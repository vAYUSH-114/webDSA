import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import './visualizer.css';
import './treesView.css';

class TreeNode {
  constructor(val, x, y, level) {
    this.val = val;
    this.x = x;
    this.y = y;
    this.level = level;
    this.left = null;
    this.right = null;
    this.state = 'normal';
  }
}

function cloneTree(node) {
  if (!node) return null;
  const copy = new TreeNode(node.val, node.x, node.y, node.level);
  copy.left = cloneTree(node.left);
  copy.right = cloneTree(node.right);
  return copy;
}

function insertSilent(root, val) {
  if (!root) return new TreeNode(val, 350, 48, 0);
  let curr = root;
  let level = 0;
  let offset = 155;
  while (curr) {
    if (val < curr.val) {
      if (!curr.left) {
        curr.left = new TreeNode(val, curr.x - offset, curr.y + 68, level + 1);
        break;
      }
      curr = curr.left;
    } else if (val > curr.val) {
      if (!curr.right) {
        curr.right = new TreeNode(val, curr.x + offset, curr.y + 68, level + 1);
        break;
      }
      curr = curr.right;
    } else {
      break; // skip duplicates cleanly
    }
    level += 1;
    offset = Math.max(38, offset * 0.54);
  }
  return root;
}

function flattenTree(node, nodes = [], edges = []) {
  if (!node) return { nodes, edges };
  nodes.push(node);
  if (node.left) {
    edges.push({ key: `${node.val}-L-${node.left.val}`, x1: node.x, y1: node.y, x2: node.left.x, y2: node.left.y });
    flattenTree(node.left, nodes, edges);
  }
  if (node.right) {
    edges.push({ key: `${node.val}-R-${node.right.val}`, x1: node.x, y1: node.y, x2: node.right.x, y2: node.right.y });
    flattenTree(node.right, nodes, edges);
  }
  return { nodes, edges };
}

function getTreeStats(node) {
  if (!node) return { count: 0, height: 0, min: '—', max: '—' };
  const heightOf = (n) => (n ? 1 + Math.max(heightOf(n.left), heightOf(n.right)) : 0);
  const countOf = (n) => (n ? 1 + countOf(n.left) + countOf(n.right) : 0);
  let minNode = node;
  while (minNode.left) minNode = minNode.left;
  let maxNode = node;
  while (maxNode.right) maxNode = maxNode.right;
  return {
    count: countOf(node),
    height: heightOf(node),
    min: minNode.val,
    max: maxNode.val,
  };
}

function buildSampleTree() {
  const sampleValues = [50, 30, 70, 20, 40, 60, 80];
  let r = null;
  for (const v of sampleValues) r = insertSilent(r, v);
  return r;
}

export default function TreesView() {
  const initialRoot = buildSampleTree();
  const initialMap = flattenTree(initialRoot);

  const [insertVal, setInsertVal] = useState('');
  const [root, setRoot] = useState(initialRoot);
  const [nodesList, setNodesList] = useState(() => initialMap.nodes);
  const [edgesList, setEdgesList] = useState(() => initialMap.edges);
  const [status, setStatus] = useState('idle');
  const [actionMsg, setActionMsg] = useState('Sample BST loaded. Insert a value or run a traversal.');
  const [actionTone, setActionTone] = useState('');
  const [traversalOrder, setTraversalOrder] = useState([]);
  const [lastTraversal, setLastTraversal] = useState('—');
  const [logs, setLogs] = useState([]);

  const timeoutsRef = useRef([]);

  const clearTimers = useCallback(() => {
    timeoutsRef.current.forEach((id) => clearTimeout(id));
    timeoutsRef.current = [];
  }, []);

  const scheduleTimeout = useCallback((fn, delay) => {
    const id = setTimeout(fn, delay);
    timeoutsRef.current.push(id);
    return id;
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const appendLog = useCallback((entry) => {
    setLogs((prev) => [entry, ...prev].slice(0, 18));
  }, []);

  const handleInsert = (e) => {
    e.preventDefault();
    if (status === 'running') return;
    const val = parseInt(insertVal, 10);
    if (Number.isNaN(val)) return;

    // Prevent duplicates
    if (nodesList.some((n) => n.val === val)) {
      setActionMsg(`Value ${val} already exists in the BST.`);
      setActionTone('compare');
      return;
    }

    if (!root) {
      const first = new TreeNode(val, 350, 48, 0);
      setRoot(first);
      setNodesList([first]);
      setEdgesList([]);
      setInsertVal('');
      setActionMsg(`Inserted root node ${val}.`);
      setActionTone('done');
      appendLog(`Insert root ${val}`);
      return;
    }

    const newRoot = cloneTree(root);
    const steps = [];
    let curr = newRoot;
    let level = 0;
    let offset = 155;
    while (curr) {
      steps.push({ type: 'compare', val: curr.val });
      if (val < curr.val) {
        if (!curr.left) {
          curr.left = new TreeNode(val, curr.x - offset, curr.y + 68, level + 1);
          steps.push({ type: 'insert', val });
          break;
        }
        curr = curr.left;
      } else {
        if (!curr.right) {
          curr.right = new TreeNode(val, curr.x + offset, curr.y + 68, level + 1);
          steps.push({ type: 'insert', val });
          break;
        }
        curr = curr.right;
      }
      level += 1;
      offset = Math.max(38, offset * 0.54);
    }

    setStatus('running');
    setInsertVal('');
    const currentFlat = flattenTree(root).nodes.map((n) => ({ ...n, state: 'normal' }));

    steps.forEach((step, idx) => {
      scheduleTimeout(() => {
        if (step.type === 'compare') {
          setNodesList(
            currentFlat.map((n) => (n.val === step.val ? { ...n, state: 'comparing' } : n))
          );
          setActionMsg(`Comparing ${val} with node ${step.val} (${val < step.val ? 'go left' : 'go right'})`);
          setActionTone('compare');
          appendLog(`Compare ${val} vs ${step.val}`);
        } else {
          const finalMap = flattenTree(newRoot);
          setRoot(newRoot);
          setNodesList(
            finalMap.nodes.map((n) => ({ ...n, state: n.val === step.val ? 'visited' : 'normal' }))
          );
          setEdgesList(finalMap.edges);
          setStatus('done');
          setActionMsg(`Inserted ${step.val} into BST.`);
          setActionTone('done');
          appendLog(`Inserted ${step.val}`);
        }
      }, idx * 420);
    });
  };

  const runTraversal = (type) => {
    if (!root || status === 'running') return;
    clearTimers();
    const fresh = flattenTree(root).nodes.map((n) => ({ ...n, state: 'normal' }));
    setNodesList(fresh);
    setTraversalOrder([]);
    setLastTraversal(type.toUpperCase());
    setStatus('running');
    setActionTone('compare');
    setActionMsg(`Running ${type} traversal...`);

    const order = [];
    const inorder = (n) => { if (!n) return; inorder(n.left); order.push(n.val); inorder(n.right); };
    const preorder = (n) => { if (!n) return; order.push(n.val); preorder(n.left); preorder(n.right); };
    const postorder = (n) => { if (!n) return; postorder(n.left); postorder(n.right); order.push(n.val); };
    const levelorder = (n) => {
      const q = [n];
      while (q.length) {
        const cur = q.shift();
        order.push(cur.val);
        if (cur.left) q.push(cur.left);
        if (cur.right) q.push(cur.right);
      }
    };

    if (type === 'inorder') inorder(root);
    else if (type === 'preorder') preorder(root);
    else if (type === 'postorder') postorder(root);
    else levelorder(root);

    order.forEach((val, idx) => {
      scheduleTimeout(() => {
        setNodesList((prev) =>
          prev.map((n) => (n.val === val ? { ...n, state: 'visited' } : n))
        );
        setTraversalOrder((prev) => [...prev, val]);
        appendLog(`Visit ${val} (${type})`);
        if (idx === order.length - 1) {
          setStatus('done');
          setActionMsg(`${type.charAt(0).toUpperCase() + type.slice(1)} traversal complete!`);
          setActionTone('done');
        }
      }, idx * 480);
    });
  };

  const handleLoadSample = () => {
    if (status === 'running') return;
    clearTimers();
    const r = buildSampleTree();
    const map = flattenTree(r);
    setRoot(r);
    setNodesList(map.nodes);
    setEdgesList(map.edges);
    setTraversalOrder([]);
    setLastTraversal('—');
    setStatus('idle');
    setActionTone('');
    setActionMsg('Loaded balanced 7-node sample BST.');
    setLogs([]);
  };

  const handleClear = () => {
    if (status === 'running') return;
    clearTimers();
    setRoot(null);
    setNodesList([]);
    setEdgesList([]);
    setTraversalOrder([]);
    setLastTraversal('—');
    setStatus('idle');
    setActionTone('');
    setActionMsg('Tree cleared. Insert a number or load the sample BST.');
    setLogs([]);
  };

  const stats = getTreeStats(root);

  return (
    <div className="viz-page">
      <div className="viz-container">
        <div className="viz-breadcrumb">
          <Link to="/dashboard">Dashboard</Link>
          <span>/</span>
          <span>Visualizers</span>
          <span>/</span>
          <span className="current">Trees · BST</span>
        </div>

        <div className="viz-title-row">
          <h1 className="viz-title">Binary Search Tree Visualizer</h1>
          <span className={`viz-status-pill ${status}`}>
            <span className="status-dot" />
            {status === 'idle' ? 'Ready' : status}
          </span>
        </div>

        {/* Controls */}
        <div className="viz-toolbar">
          <form className="viz-btn-row" onSubmit={handleInsert}>
            <input
              type="number"
              className="viz-input"
              placeholder="Value (e.g. 45)"
              value={insertVal}
              onChange={(e) => setInsertVal(e.target.value)}
              disabled={status === 'running'}
              style={{ width: '130px' }}
            />
            <button type="submit" className="viz-btn primary" disabled={status === 'running'}>
              Insert
            </button>
          </form>

          <div className="viz-btn-row">
            <button type="button" className="viz-btn" onClick={() => runTraversal('inorder')} disabled={status === 'running' || !root}>
              Inorder
            </button>
            <button type="button" className="viz-btn" onClick={() => runTraversal('preorder')} disabled={status === 'running' || !root}>
              Preorder
            </button>
            <button type="button" className="viz-btn" onClick={() => runTraversal('postorder')} disabled={status === 'running' || !root}>
              Postorder
            </button>
            <button type="button" className="viz-btn" onClick={() => runTraversal('level')} disabled={status === 'running' || !root}>
              Level Order
            </button>
          </div>

          <div className="viz-btn-row">
            <button type="button" className="viz-btn" onClick={handleLoadSample} disabled={status === 'running'}>
              Sample BST
            </button>
            <button type="button" className="viz-btn danger" onClick={handleClear} disabled={status === 'running'}>
              Clear
            </button>
          </div>
        </div>

        {/* Main 2-Column Stage */}
        <div className="viz-grid">
          <section className="viz-canvas-card">
            <div className={`viz-action-banner ${actionTone}`}>{actionMsg}</div>

            <div className="tree-svg-stage">
              {nodesList.length === 0 ? (
                <div className="empty-tree-placeholder">
                  Tree is empty. Insert a number above or click <strong>Sample BST</strong>.
                </div>
              ) : (
                <svg viewBox="0 0 700 380" className="tree-svg">
                  {edgesList.map((edge) => (
                    <line
                      key={edge.key}
                      x1={edge.x1}
                      y1={edge.y1}
                      x2={edge.x2}
                      y2={edge.y2}
                      className="tree-edge"
                    />
                  ))}
                  {nodesList.map((node) => (
                    <g key={node.val}>
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="22"
                        className={`tree-node ${node.state === 'comparing' ? 'comparing' : node.state === 'visited' ? 'visited' : ''}`}
                      />
                      <text
                        x={node.x}
                        y={node.y + 5}
                        className="tree-node-label"
                        textAnchor="middle"
                      >
                        {node.val}
                      </text>
                    </g>
                  ))}
                </svg>
              )}
            </div>

            <div className="viz-legend">
              <div className="viz-legend-item"><span className="viz-legend-dot" style={{ background: '#1e293b', border: '2px solid #64748b' }} /> Normal Node</div>
              <div className="viz-legend-item"><span className="viz-legend-dot" style={{ background: '#ef4444' }} /> Comparing Path</div>
              <div className="viz-legend-item"><span className="viz-legend-dot" style={{ background: '#818cf8' }} /> Inserted / Visited</div>
            </div>
          </section>

          <aside className="viz-insights-card">
            <h3 className="viz-insights-title">Tree Insights</h3>

            <div className="viz-insight-box">
              <h4>Live Metrics</h4>
              <div className="viz-stats-grid">
                <div className="viz-stat"><span>Nodes</span><strong>{stats.count}</strong></div>
                <div className="viz-stat"><span>Height</span><strong>{stats.height}</strong></div>
                <div className="viz-stat"><span>Min</span><strong>{stats.min}</strong></div>
                <div className="viz-stat"><span>Max</span><strong>{stats.max}</strong></div>
              </div>
            </div>

            <div className="viz-insight-box">
              <h4>Complexity (Balanced BST)</h4>
              <div className="viz-complexity-grid">
                <div className="viz-complexity-item"><span>Insert</span><strong>O(log N)</strong></div>
                <div className="viz-complexity-item"><span>Search</span><strong>O(log N)</strong></div>
                <div className="viz-complexity-item"><span>Traversal</span><strong>O(N)</strong></div>
              </div>
            </div>

            <div className="viz-insight-box">
              <h4>Traversal Output ({lastTraversal})</h4>
              <div className="viz-seq-strip">
                {traversalOrder.length === 0 ? (
                  <span className="viz-muted">Run a traversal to inspect order.</span>
                ) : (
                  traversalOrder.map((val, idx) => (
                    <span
                      key={`${val}-${idx}`}
                      className={`viz-seq-badge ${idx === traversalOrder.length - 1 ? 'latest' : ''}`}
                    >
                      {val}
                    </span>
                  ))
                )}
              </div>
            </div>

            <div className="viz-insight-box">
              <h4>Execution Log</h4>
              <div className="viz-log-list">
                {logs.length === 0 ? (
                  <span className="viz-muted">No operations yet.</span>
                ) : (
                  logs.map((entry, idx) => (
                    <div key={idx} className={`viz-log-item ${idx === 0 ? 'latest' : ''}`}>
                      {entry}
                    </div>
                  ))
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
