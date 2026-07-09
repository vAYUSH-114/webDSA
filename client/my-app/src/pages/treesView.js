import React, { useState, useEffect, useRef } from 'react';
import './treesView.css';

// Node class helper
class TreeNode {
  constructor(val, x, y, level) {
    this.val = val;
    this.x = x;
    this.y = y;
    this.level = level;
    this.left = null;
    this.right = null;
    this.state = 'normal'; // 'normal', 'comparing', 'visited'
  }
}

export default function TreesView() {
  const [insertVal, setInsertVal] = useState('');
  const [root, setRoot] = useState(null);
  const [nodesList, setNodesList] = useState([]); // Flat list of nodes for rendering
  const [edgesList, setEdgesList] = useState([]); // Flat list of lines connecting nodes for rendering
  const [isAnimating, setIsAnimating] = useState(false);

  const timeoutsRef = useRef([]);
  const scheduleTimeout = (fn, delay) => {
    const id = setTimeout(fn, delay);
    timeoutsRef.current.push(id);
    return id;
  };

  useEffect(() => {
    return () => {
      // Clear all scheduled timeouts on unmount
      timeoutsRef.current.forEach(id => clearTimeout(id));
    };
  }, []);

  // Insert a value into the BST
  const handleInsert = (e) => {
    e.preventDefault();
    if (isAnimating) return;
    const val = parseInt(insertVal);
    if (isNaN(val)) return;

    // Reset node states to normal before inserting
    const cleanNodes = nodesList.map(n => ({ ...n, state: 'normal' }));
    
    let newRoot = null;
    if (!root) {
      // First Node - Root
      newRoot = new TreeNode(val, 325, 45, 0);
      setRoot(newRoot);
      setNodesList([newRoot]);
      setEdgesList([]);
    } else {
      newRoot = cloneTree(root);
      const animationSteps = [];
      insertHelper(newRoot, val, 325, 45, 0, 140, animationSteps);
      
      // Animate insertion comparison path
      animateInsertPath(animationSteps, newRoot);
    }

    setInsertVal('');
  };

  const cloneTree = (node) => {
    if (!node) return null;
    const cloned = new TreeNode(node.val, node.x, node.y, node.level);
    cloned.left = cloneTree(node.left);
    cloned.right = cloneTree(node.right);
    return cloned;
  };

  const insertHelper = (currentNode, val, parentX, parentY, level, offset, steps) => {
    steps.push({ id: `${currentNode.x}-${currentNode.y}`, type: 'compare' });
    
    if (val < currentNode.val) {
      if (!currentNode.left) {
        const nextX = currentNode.x - offset;
        const nextY = currentNode.y + 60;
        currentNode.left = new TreeNode(val, nextX, nextY, level + 1);
        steps.push({ id: `${nextX}-${nextY}`, type: 'insert' });
      } else {
        insertHelper(currentNode.left, val, currentNode.x, currentNode.y, level + 1, offset * 0.55, steps);
      }
    } else {
      if (!currentNode.right) {
        const nextX = currentNode.x + offset;
        const nextY = currentNode.y + 60;
        currentNode.right = new TreeNode(val, nextX, nextY, level + 1);
        steps.push({ id: `${nextX}-${nextY}`, type: 'insert' });
      } else {
        insertHelper(currentNode.right, val, currentNode.x, currentNode.y, level + 1, offset * 0.55, steps);
      }
    }
  };

  const animateInsertPath = (steps, newTreeRoot) => {
    setIsAnimating(true);
    let delay = 0;
    
    // Flat mapping the current values for visual update
    const getNodesAndEdges = (node, nodes = [], edges = []) => {
      if (!node) return { nodes, edges };
      nodes.push(node);
      if (node.left) {
        edges.push({ x1: node.x, y1: node.y, x2: node.left.x, y2: node.left.y });
        getNodesAndEdges(node.left, nodes, edges);
      }
      if (node.right) {
        edges.push({ x1: node.x, y1: node.y, x2: node.right.x, y2: node.right.y });
        getNodesAndEdges(node.right, nodes, edges);
      }
      return { nodes, edges };
    };

    const initialMap = getNodesAndEdges(root);
    let currentVisualNodes = initialMap.nodes.map(n => ({ ...n, state: 'normal' }));
    
    for (let i = 0; i < steps.length; i++) {
      const step = steps[i];
      scheduleTimeout(() => {
        if (step.type === 'compare') {
          setNodesList(currentVisualNodes.map(n => 
            `${n.x}-${n.y}` === step.id ? { ...n, state: 'comparing' } : n
          ));
        } else if (step.type === 'insert') {
          // Commit the updated trees
          setRoot(newTreeRoot);
          const finalMap = getNodesAndEdges(newTreeRoot);
          const finalNodes = finalMap.nodes.map(n => 
            `${n.x}-${n.y}` === step.id ? { ...n, state: 'visited' } : { ...n, state: 'normal' }
          );
          setNodesList(finalNodes);
          setEdgesList(finalMap.edges);
          setIsAnimating(false);
        }
      }, delay);
      delay += 500;
    }
  };

  // Traversal animations
  const runTraversal = (type) => {
    if (!root || isAnimating) return;
    setIsAnimating(true);
    
    // reset node states to normal first
    const freshNodes = nodesList.map(n => ({ ...n, state: 'normal' }));
    setNodesList(freshNodes);

    const traversalOrder = [];
    if (type === 'preorder') preorderHelper(root, traversalOrder);
    else if (type === 'inorder') inorderHelper(root, traversalOrder);
    else if (type === 'postorder') postorderHelper(root, traversalOrder);

    let delay = 0;
    for (let i = 0; i < traversalOrder.length; i++) {
      const nodeKey = `${traversalOrder[i].x}-${traversalOrder[i].y}`;
      scheduleTimeout(() => {
        setNodesList(prev => prev.map(n => 
          `${n.x}-${n.y}` === nodeKey ? { ...n, state: 'visited' } : n
        ));
        if (i === traversalOrder.length - 1) {
          setIsAnimating(false);
        }
      }, delay);
      delay += 600;
    }
  };

  const preorderHelper = (node, order) => {
    if (!node) return;
    order.push(node);
    preorderHelper(node.left, order);
    preorderHelper(node.right, order);
  };

  const inorderHelper = (node, order) => {
    if (!node) return;
    inorderHelper(node.left, order);
    order.push(node);
    inorderHelper(node.right, order);
  };

  const postorderHelper = (node, order) => {
    if (!node) return;
    postorderHelper(node.left, order);
    postorderHelper(node.right, order);
    order.push(node);
  };

  const clearTree = () => {
    if (isAnimating) return;
    setRoot(null);
    setNodesList([]);
    setEdgesList([]);
  };

  return (
    <div className="trees-view">
      <div className="view-header">
        <h2 className="view-title">BST Binary Search Tree Visualizer</h2>
        <div className="control-bar">
          <form className="control-group" onSubmit={handleInsert}>
            <label>Insert Value:</label>
            <input 
              type="number" 
              placeholder="e.g. 50"
              value={insertVal}
              onChange={(e) => setInsertVal(e.target.value)}
              disabled={isAnimating}
              style={{ width: '100px', padding: '8px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: '#1e293b', color: '#fff', outline: 'none' }}
            />
            <button type="submit" className="btn btn-sort" disabled={isAnimating}>
              Insert
            </button>
          </form>

          <div className="control-group">
            <button className="btn btn-action" onClick={() => runTraversal('inorder')} disabled={isAnimating || !root}>
              Inorder (LVR)
            </button>
            <button className="btn btn-action" onClick={() => runTraversal('preorder')} disabled={isAnimating || !root}>
              Preorder (VLR)
            </button>
            <button className="btn btn-action" onClick={() => runTraversal('postorder')} disabled={isAnimating || !root}>
              Postorder (LRV)
            </button>
          </div>

          <button className="btn btn-logout-nav" style={{ padding: '10px 18px' }} onClick={clearTree} disabled={isAnimating}>
            Clear Tree
          </button>
        </div>
      </div>

      <div className="svg-container">
        {nodesList.length === 0 ? (
          <div className="empty-tree-placeholder">
            <p>Tree is empty. Insert a numeric value above to start constructing your Binary Search Tree (BST).</p>
          </div>
        ) : (
          <svg width="650" height="350" className="tree-svg">
            {/* Draw Edges */}
            {edgesList.map((edge) => (
              <line 
                key={`${edge.x1}-${edge.y1}-${edge.x2}-${edge.y2}`}
                x1={edge.x1}
                y1={edge.y1}
                x2={edge.x2}
                y2={edge.y2}
                className="tree-edge"
              />
            ))}

            {/* Draw Nodes */}
            {nodesList.map((node) => {
              let nodeClass = 'tree-node';
              if (node.state === 'comparing') nodeClass = 'tree-node comparing';
              else if (node.state === 'visited') nodeClass = 'tree-node visited';
              
              return (
                <g key={`${node.x}-${node.y}`}>
                  <circle 
                    cx={node.x}
                    cy={node.y}
                    r="20"
                    className={nodeClass}
                  />
                  <text 
                    x={node.x}
                    y={node.y + 4}
                    className="tree-node-label"
                    textAnchor="middle"
                  >
                    {node.val}
                  </text>
                </g>
              );
            })}
          </svg>
        )}
      </div>

      <div className="legend">
        <div className="legend-item"><span className="dot current"></span> Normal Node</div>
        <div className="legend-item"><span className="dot compare"></span> Comparing Path</div>
        <div className="legend-item"><span className="dot done"></span> Inserted / Visited</div>
      </div>
    </div>
  );
}
