import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { dijkstra, getNodesInShortestPathOrder } from '../algorithms/dijkstra.js';
import { getBfsAnimations, getDfsAnimations } from '../algorithms/graph.js';
import './visualizer.css';
import './graphsView.css';

const GRID_ROWS = 14;
const GRID_COLS = 30;
const START_ROW = 6;
const START_COL = 5;
const FINISH_ROW = 6;
const FINISH_COL = 24;

const INITIAL_GRAPH_NODES = [
  { id: 1, label: 'A', x: 90, y: 155, state: 'normal' },
  { id: 2, label: 'B', x: 245, y: 65, state: 'normal' },
  { id: 3, label: 'C', x: 245, y: 245, state: 'normal' },
  { id: 4, label: 'D', x: 410, y: 65, state: 'normal' },
  { id: 5, label: 'E', x: 410, y: 245, state: 'normal' },
  { id: 6, label: 'F', x: 560, y: 155, state: 'normal' },
];

const INITIAL_GRAPH_EDGES = [
  { source: 1, target: 2, state: 'normal' },
  { source: 1, target: 3, state: 'normal' },
  { source: 2, target: 4, state: 'normal' },
  { source: 2, target: 3, state: 'normal' },
  { source: 3, target: 5, state: 'normal' },
  { source: 4, target: 5, state: 'normal' },
  { source: 4, target: 6, state: 'normal' },
  { source: 5, target: 6, state: 'normal' },
];

function createEmptyGrid(wallChance = 0) {
  const rows = [];
  for (let r = 0; r < GRID_ROWS; r++) {
    const row = [];
    for (let c = 0; c < GRID_COLS; c++) {
      const isStart = r === START_ROW && c === START_COL;
      const isFinish = r === FINISH_ROW && c === FINISH_COL;
      row.push({
        row: r,
        col: c,
        isStart,
        isFinish,
        isWall: !isStart && !isFinish && Math.random() < wallChance,
        distance: Infinity,
        isVisited: false,
        previousNode: null,
      });
    }
    rows.push(row);
  }
  return rows;
}

export default function GraphsView() {
  const [activeTab, setActiveTab] = useState('dijkstra'); // 'dijkstra' | 'graph'
  const [grid, setGrid] = useState(() => createEmptyGrid(0));
  const [mousePressed, setMousePressed] = useState(false);
  const [speed, setSpeed] = useState(18);
  const [status, setStatus] = useState('idle'); // idle | running | done | warn
  const [actionMsg, setActionMsg] = useState('Click or drag cells to draw walls, then run Dijkstra.');
  const [actionTone, setActionTone] = useState('');
  const [visitedCount, setVisitedCount] = useState(0);
  const [pathLength, setPathLength] = useState(0);
  const [logs, setLogs] = useState([]);

  // Node graph state
  const [startNodeId, setStartNodeId] = useState(1);
  const [graphNodes, setGraphNodes] = useState(INITIAL_GRAPH_NODES);
  const [graphEdges, setGraphEdges] = useState(INITIAL_GRAPH_EDGES);
  const [traversalOrder, setTraversalOrder] = useState([]);
  const [lastGraphAlgo, setLastGraphAlgo] = useState('BFS');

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

  const clearGridVisualClasses = useCallback((targetGrid) => {
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const node = targetGrid[r]?.[c];
        const el = document.getElementById(`node-${r}-${c}`);
        if (!el || !node) continue;
        if (node.isStart) el.className = 'grid-node node-start';
        else if (node.isFinish) el.className = 'grid-node node-finish';
        else if (node.isWall) el.className = 'grid-node node-wall';
        else el.className = 'grid-node';
      }
    }
  }, []);

  const toggleWall = (row, col) => {
    setGrid((prev) =>
      prev.map((r, rIdx) =>
        rIdx !== row
          ? r
          : r.map((node, cIdx) => {
              if (cIdx !== col || node.isStart || node.isFinish) return node;
              return { ...node, isWall: !node.isWall };
            })
      )
    );
  };

  const handleResetGrid = (wallChance = 0) => {
    if (status === 'running') return;
    clearTimers();
    const next = createEmptyGrid(wallChance);
    setGrid(next);
    setVisitedCount(0);
    setPathLength(0);
    setStatus('idle');
    setActionTone('');
    setActionMsg(
      wallChance > 0
        ? 'Random maze generated — run Dijkstra to find the shortest path.'
        : 'Board cleared. Draw walls or generate a random maze.'
    );
    setLogs([]);
    requestAnimationFrame(() => clearGridVisualClasses(next));
  };

  const handleClearPath = () => {
    if (status === 'running') return;
    clearTimers();
    clearGridVisualClasses(grid);
    setVisitedCount(0);
    setPathLength(0);
    setStatus('idle');
    setActionTone('');
    setActionMsg('Path cleared. Walls kept intact.');
  };

  const runDijkstra = () => {
    if (status === 'running') return;
    clearTimers();
    clearGridVisualClasses(grid);
    setVisitedCount(0);
    setPathLength(0);
    setLogs([]);
    setStatus('running');
    setActionMsg('Exploring shortest distances from Start...');
    setActionTone('compare');

    scheduleTimeout(() => {
      const gridCopy = grid.map((row) =>
        row.map((node) => ({ ...node, distance: Infinity, isVisited: false, previousNode: null }))
      );
      const startNode = gridCopy[START_ROW][START_COL];
      const finishNode = gridCopy[FINISH_ROW][FINISH_COL];
      const visited = dijkstra(gridCopy, startNode, finishNode);
      const shortestPath = getNodesInShortestPathOrder(finishNode);
      const reached = finishNode.isVisited;

      visited.forEach((node, i) => {
        scheduleTimeout(() => {
          setVisitedCount(i + 1);
          if (!node.isStart && !node.isFinish) {
            const el = document.getElementById(`node-${node.row}-${node.col}`);
            if (el) el.className = 'grid-node node-visited';
          }
          if (i % 12 === 0 || i === visited.length - 1) {
            appendLog(`Visit (${node.row}, ${node.col}) dist=${node.distance}`);
          }
        }, speed * i);
      });

      const pathStartDelay = speed * visited.length + 120;
      if (!reached) {
        scheduleTimeout(() => {
          setStatus('warn');
          setActionMsg('No path found — target is blocked by walls.');
          setActionTone('compare');
          appendLog('Target unreachable.');
        }, pathStartDelay);
        return;
      }

      shortestPath.forEach((node, i) => {
        scheduleTimeout(() => {
          setPathLength(i + 1);
          if (!node.isStart && !node.isFinish) {
            const el = document.getElementById(`node-${node.row}-${node.col}`);
            if (el) el.className = 'grid-node node-shortest-path';
          }
          if (i === shortestPath.length - 1) {
            setStatus('done');
            setActionMsg(`Shortest path found! Length: ${shortestPath.length - 1} steps.`);
            setActionTone('done');
            appendLog(`Done — shortest path: ${shortestPath.length - 1} steps.`);
          }
        }, pathStartDelay + 35 * i);
      });
    }, 30);
  };

  const resetGraph = useCallback(() => {
    clearTimers();
    setGraphNodes(INITIAL_GRAPH_NODES);
    setGraphEdges(INITIAL_GRAPH_EDGES);
    setTraversalOrder([]);
    setVisitedCount(0);
    setStatus('idle');
    setActionTone('');
    setActionMsg('Pick a starting node and animate BFS or DFS.');
    setLogs([]);
  }, [clearTimers]);

  const animateGraphTraversal = (type) => {
    if (status === 'running') return;
    resetGraph();
    setLastGraphAlgo(type.toUpperCase());
    setStatus('running');
    setActionTone('compare');
    const startLabel = INITIAL_GRAPH_NODES.find((n) => n.id === startNodeId)?.label || 'A';
    setActionMsg(`Running ${type.toUpperCase()} starting from Node ${startLabel}...`);

    const nodeIds = INITIAL_GRAPH_NODES.map((n) => n.id);
    const edgePairs = INITIAL_GRAPH_EDGES.map((e) => ({ source: e.source, target: e.target }));
    const anims =
      type === 'bfs'
        ? getBfsAnimations(nodeIds, edgePairs, startNodeId)
        : getDfsAnimations(nodeIds, edgePairs, startNodeId);

    const stepMs = Math.max(220, speed * 22);
    let visitNum = 0;

    anims.forEach((step, idx) => {
      scheduleTimeout(() => {
        if (step.type === 'node-visited') {
          visitNum += 1;
          const label = INITIAL_GRAPH_NODES.find((n) => n.id === step.id)?.label || '?';
          setGraphNodes((prev) =>
            prev.map((n) => (n.id === step.id ? { ...n, state: 'visited', order: visitNum } : n))
          );
          setTraversalOrder((prev) => [...prev, label]);
          setVisitedCount(visitNum);
          appendLog(`Visit node ${label} (#${visitNum})`);
        } else if (step.type === 'edge-traversed') {
          const sl = INITIAL_GRAPH_NODES.find((n) => n.id === step.source)?.label;
          const tl = INITIAL_GRAPH_NODES.find((n) => n.id === step.target)?.label;
          setGraphEdges((prev) =>
            prev.map((e) =>
              (e.source === step.source && e.target === step.target) ||
              (e.source === step.target && e.target === step.source)
                ? { ...e, state: 'visited' }
                : e
            )
          );
          appendLog(`Traverse edge ${sl} — ${tl}`);
        }

        if (idx === anims.length - 1) {
          setStatus('done');
          setActionMsg(`${type.toUpperCase()} traversal complete!`);
          setActionTone('done');
        }
      }, stepMs * idx);
    });
  };

  const wallCount = grid.reduce(
    (sum, row) => sum + row.filter((n) => n.isWall).length,
    0
  );

  return (
    <div className="viz-page">
      <div className="viz-container">
        <div className="viz-breadcrumb">
          <Link to="/dashboard">Dashboard</Link>
          <span>/</span>
          <span>Visualizers</span>
          <span>/</span>
          <span className="current">
            Graphs · {activeTab === 'dijkstra' ? 'Dijkstra Grid' : lastGraphAlgo}
          </span>
        </div>

        <div className="viz-title-row">
          <h1 className="viz-title">Graphs &amp; Pathfinding Visualizer</h1>
          <span className={`viz-status-pill ${status}`}>
            <span className="status-dot" />
            {status === 'idle' ? 'Ready' : status === 'warn' ? 'Blocked' : status}
          </span>
        </div>

        {/* Mode & Control Toolbar */}
        <div className="viz-toolbar">
          <div className="viz-chip-group">
            <button
              type="button"
              className={`viz-chip ${activeTab === 'dijkstra' ? 'active' : ''}`}
              disabled={status === 'running'}
              onClick={() => {
                setActiveTab('dijkstra');
                clearTimers();
                setStatus('idle');
                setActionTone('');
                setActionMsg('Click or drag cells to draw walls, then run Dijkstra.');
                setLogs([]);
              }}
            >
              Dijkstra Grid
            </button>
            <button
              type="button"
              className={`viz-chip ${activeTab === 'graph' ? 'active' : ''}`}
              disabled={status === 'running'}
              onClick={() => {
                setActiveTab('graph');
                resetGraph();
              }}
            >
              BFS &amp; DFS Graph
            </button>
          </div>

          <div className="viz-control-block">
            <label className="viz-control-label" htmlFor="graph-speed">Speed ({speed}ms)</label>
            <input
              id="graph-speed"
              type="range"
              className="viz-range"
              min="5"
              max="50"
              value={speed}
              disabled={status === 'running'}
              onChange={(e) => setSpeed(Number(e.target.value))}
            />
          </div>

          {activeTab === 'dijkstra' ? (
            <div className="viz-btn-row">
              <button type="button" className="viz-btn primary" onClick={runDijkstra} disabled={status === 'running'}>
                Visualize Dijkstra
              </button>
              <button type="button" className="viz-btn" onClick={() => handleResetGrid(0.26)} disabled={status === 'running'}>
                Random Maze
              </button>
              <button type="button" className="viz-btn" onClick={handleClearPath} disabled={status === 'running'}>
                Clear Path
              </button>
              <button type="button" className="viz-btn danger" onClick={() => handleResetGrid(0)} disabled={status === 'running'}>
                Clear Board
              </button>
            </div>
          ) : (
            <div className="viz-btn-row">
              <select
                className="viz-select"
                value={startNodeId}
                disabled={status === 'running'}
                onChange={(e) => setStartNodeId(Number(e.target.value))}
                aria-label="Start Node"
              >
                {INITIAL_GRAPH_NODES.map((n) => (
                  <option key={n.id} value={n.id}>Start: Node {n.label}</option>
                ))}
              </select>
              <button type="button" className="viz-btn primary" onClick={() => animateGraphTraversal('bfs')} disabled={status === 'running'}>
                Animate BFS
              </button>
              <button type="button" className="viz-btn primary" onClick={() => animateGraphTraversal('dfs')} disabled={status === 'running'}>
                Animate DFS
              </button>
              <button type="button" className="viz-btn" onClick={resetGraph} disabled={status === 'running'}>
                Reset
              </button>
            </div>
          )}
        </div>

        {/* Main 2-Column Stage */}
        <div className="viz-grid">
          <section className="viz-canvas-card">
            <div className={`viz-action-banner ${actionTone}`}>{actionMsg}</div>

            {activeTab === 'dijkstra' ? (
              <>
                <div
                  className="grid-board"
                  onMouseLeave={() => setMousePressed(false)}
                  onMouseUp={() => setMousePressed(false)}
                >
                  {grid.map((row, rIdx) => (
                    <div key={rIdx} className="grid-row">
                      {row.map((node, cIdx) => {
                        let cls = 'grid-node';
                        if (node.isStart) cls += ' node-start';
                        else if (node.isFinish) cls += ' node-finish';
                        else if (node.isWall) cls += ' node-wall';
                        return (
                          <div
                            key={cIdx}
                            id={`node-${node.row}-${node.col}`}
                            className={cls}
                            onMouseDown={() => {
                              if (status === 'running') return;
                              toggleWall(node.row, node.col);
                              setMousePressed(true);
                            }}
                            onMouseEnter={() => {
                              if (!mousePressed || status === 'running') return;
                              toggleWall(node.row, node.col);
                            }}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>

                <div className="viz-legend">
                  <div className="viz-legend-item"><span className="viz-legend-dot" style={{ background: '#10b981' }} /> Start</div>
                  <div className="viz-legend-item"><span className="viz-legend-dot" style={{ background: '#ef4444' }} /> Target</div>
                  <div className="viz-legend-item"><span className="viz-legend-dot" style={{ background: '#0f172a', border: '1px solid #475569' }} /> Wall</div>
                  <div className="viz-legend-item"><span className="viz-legend-dot" style={{ background: '#38bdf8' }} /> Visited</div>
                  <div className="viz-legend-item"><span className="viz-legend-dot" style={{ background: '#fbbf24' }} /> Shortest Path</div>
                </div>
              </>
            ) : (
              <>
                <div className="svg-container">
                  <svg viewBox="0 0 650 310" className="graph-svg">
                    {graphEdges.map((edge, idx) => {
                      const s = graphNodes.find((n) => n.id === edge.source);
                      const t = graphNodes.find((n) => n.id === edge.target);
                      if (!s || !t) return null;
                      return (
                        <line
                          key={idx}
                          x1={s.x}
                          y1={s.y}
                          x2={t.x}
                          y2={t.y}
                          className={`edge ${edge.state === 'visited' ? 'visited' : ''}`}
                        />
                      );
                    })}
                    {graphNodes.map((node) => (
                      <g
                        key={node.id}
                        className="node-group"
                        onClick={() => status !== 'running' && setStartNodeId(node.id)}
                      >
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r="24"
                          className={`circle-node ${node.state === 'visited' ? 'visited' : ''} ${node.id === startNodeId ? 'start-ring' : ''}`}
                        />
                        <text x={node.x} y={node.y + 5} className="node-label" textAnchor="middle">
                          {node.label}
                        </text>
                        {node.order && (
                          <g transform={`translate(${node.x + 18}, ${node.y - 18})`}>
                            <circle r="10" fill="#10b981" />
                            <text y="4" textAnchor="middle" fill="#052e16" fontSize="10" fontWeight="800">
                              {node.order}
                            </text>
                          </g>
                        )}
                      </g>
                    ))}
                  </svg>
                </div>

                <div className="viz-legend">
                  <div className="viz-legend-item"><span className="viz-legend-dot" style={{ background: '#1e293b', border: '2px solid #10b981' }} /> Start Node</div>
                  <div className="viz-legend-item"><span className="viz-legend-dot" style={{ background: '#818cf8' }} /> Visited</div>
                  <div className="viz-legend-item"><span className="viz-legend-dot" style={{ background: '#10b981' }} /> Visit Order</div>
                </div>
              </>
            )}
          </section>

          <aside className="viz-insights-card">
            <h3 className="viz-insights-title">Insights &amp; Live Execution</h3>

            <div className="viz-insight-box">
              <h4>Complexity</h4>
              {activeTab === 'dijkstra' ? (
                <div className="viz-complexity-grid">
                  <div className="viz-complexity-item"><span>Time</span><strong>O(V log V)</strong></div>
                  <div className="viz-complexity-item"><span>Space</span><strong>O(V)</strong></div>
                  <div className="viz-complexity-item"><span>Optimal</span><strong>Yes</strong></div>
                </div>
              ) : (
                <div className="viz-complexity-grid">
                  <div className="viz-complexity-item"><span>Time</span><strong>O(V + E)</strong></div>
                  <div className="viz-complexity-item"><span>Space</span><strong>O(V)</strong></div>
                  <div className="viz-complexity-item"><span>Shortest</span><strong>{lastGraphAlgo === 'BFS' ? 'Yes' : 'No'}</strong></div>
                </div>
              )}
            </div>

            <div className="viz-insight-box">
              <h4>Real-Time Stats</h4>
              <div className="viz-stats-grid">
                <div className="viz-stat"><span>Visited</span><strong>{visitedCount}</strong></div>
                {activeTab === 'dijkstra' ? (
                  <>
                    <div className="viz-stat"><span>Path Steps</span><strong>{pathLength > 0 ? pathLength - 1 : 0}</strong></div>
                    <div className="viz-stat"><span>Walls</span><strong>{wallCount}</strong></div>
                    <div className="viz-stat"><span>Grid</span><strong>{GRID_ROWS}×{GRID_COLS}</strong></div>
                  </>
                ) : (
                  <>
                    <div className="viz-stat"><span>Nodes</span><strong>{INITIAL_GRAPH_NODES.length}</strong></div>
                    <div className="viz-stat"><span>Edges</span><strong>{INITIAL_GRAPH_EDGES.length}</strong></div>
                    <div className="viz-stat"><span>Mode</span><strong>{lastGraphAlgo}</strong></div>
                  </>
                )}
              </div>
            </div>

            {activeTab === 'graph' && (
              <div className="viz-insight-box">
                <h4>Traversal Order</h4>
                <div className="viz-seq-strip">
                  {traversalOrder.length === 0 ? (
                    <span className="viz-muted">Run BFS or DFS to see order.</span>
                  ) : (
                    traversalOrder.map((label, idx) => (
                      <span
                        key={`${label}-${idx}`}
                        className={`viz-seq-badge ${idx === traversalOrder.length - 1 ? 'latest' : ''}`}
                      >
                        {label}
                      </span>
                    ))
                  )}
                </div>
              </div>
            )}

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
