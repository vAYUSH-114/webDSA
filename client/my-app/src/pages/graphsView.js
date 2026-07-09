import React, { useState, useEffect, useRef } from 'react';
import { dijkstra, getNodesInShortestPathOrder } from '../algorithms/dijkstra.js';
import { getBfsAnimations, getDfsAnimations } from '../algorithms/graph.js';
import './graphsView.css';

// Grid Constants for Dijkstra
const GRID_ROWS = 15;
const GRID_COLS = 35;
const START_NODE_ROW = 7;
const START_NODE_COL = 6;
const FINISH_NODE_ROW = 7;
const FINISH_NODE_COL = 28;

export default function GraphsView() {
  const [activeTab, setActiveTab] = useState('dijkstra'); // 'dijkstra' or 'graph'
  const [grid, setGrid] = useState([]);
  const [mouseIsPressed, setMouseIsPressed] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  // Track every setTimeout ID so we can cancel them all on unmount
  const timeoutsRef = useRef([]);
  const scheduleTimeout = (fn, delay) => {
    const id = setTimeout(fn, delay);
    timeoutsRef.current.push(id);
    return id;
  };

  // Cancel pending animation timers when the component is removed from the DOM
  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach(id => clearTimeout(id));
    };
  }, []);

  // BFS / DFS Node-Edge Graph state
  const [graphNodes, setGraphNodes] = useState([
    { id: 1, label: 'A', x: 100, y: 150, state: 'normal' },
    { id: 2, label: 'B', x: 250, y: 70, state: 'normal' },
    { id: 3, label: 'C', x: 250, y: 230, state: 'normal' },
    { id: 4, label: 'D', x: 400, y: 70, state: 'normal' },
    { id: 5, label: 'E', x: 400, y: 230, state: 'normal' },
    { id: 6, label: 'F', x: 550, y: 150, state: 'normal' },
  ]);
  const [graphEdges, setGraphEdges] = useState([
    { source: 1, target: 2, state: 'normal' },
    { source: 1, target: 3, state: 'normal' },
    { source: 2, target: 4, state: 'normal' },
    { source: 2, target: 3, state: 'normal' },
    { source: 3, target: 5, state: 'normal' },
    { source: 4, target: 5, state: 'normal' },
    { source: 4, target: 6, state: 'normal' },
    { source: 5, target: 6, state: 'normal' },
  ]);

  // Handle Dijkstra Grid Initialization
  const initializeGrid = () => {
    const nodes = [];
    for (let r = 0; r < GRID_ROWS; r++) {
      const currentRow = [];
      for (let c = 0; c < GRID_COLS; c++) {
        currentRow.push({
          row: r,
          col: c,
          isStart: r === START_NODE_ROW && c === START_NODE_COL,
          isFinish: r === FINISH_NODE_ROW && c === FINISH_NODE_COL,
          distance: Infinity,
          isVisited: false,
          isWall: false,
          previousNode: null,
        });
      }
      nodes.push(currentRow);
    }
    setGrid(nodes);
  };

  useEffect(() => {
    initializeGrid();
  }, []);

  // Grid wall toggles
  const handleMouseDown = (row, col) => {
    if (isAnimating) return;
    const newGrid = getNewGridWithWallToggled(grid, row, col);
    setGrid(newGrid);
    setMouseIsPressed(true);
  };

  const handleMouseEnter = (row, col) => {
    if (!mouseIsPressed || isAnimating) return;
    const newGrid = getNewGridWithWallToggled(grid, row, col);
    setGrid(newGrid);
  };

  const handleMouseUp = () => {
    setMouseIsPressed(false);
  };

  const getNewGridWithWallToggled = (grid, row, col) => {
    const newGrid = grid.map(r => r.slice());
    const node = newGrid[row][col];
    if (!node.isStart && !node.isFinish) {
      const newNode = {
        ...node,
        isWall: !node.isWall,
      };
      newGrid[row][col] = newNode;
    }
    return newGrid;
  };

  // Dijkstra Visualizer Execution
  const animateDijkstra = (visitedNodesInOrder, nodesInShortestPathOrder) => {
    setIsAnimating(true);
    for (let i = 0; i <= visitedNodesInOrder.length; i++) {
      if (i === visitedNodesInOrder.length) {
        scheduleTimeout(() => {
          animateShortestPath(nodesInShortestPathOrder);
        }, 15 * i);
        return;
      }
      scheduleTimeout(() => {
        const node = visitedNodesInOrder[i];
        if (!node.isStart && !node.isFinish) {
          const el = document.getElementById(`node-${node.row}-${node.col}`);
          if (el) el.className = 'grid-node node-visited';
        }
      }, 15 * i);
    }
  };

  const animateShortestPath = (nodesInShortestPathOrder) => {
    for (let i = 0; i < nodesInShortestPathOrder.length; i++) {
      scheduleTimeout(() => {
        const node = nodesInShortestPathOrder[i];
        if (!node.isStart && !node.isFinish) {
          const el = document.getElementById(`node-${node.row}-${node.col}`);
          if (el) el.className = 'grid-node node-shortest-path';
        }
        if (i === nodesInShortestPathOrder.length - 1) {
          setIsAnimating(false);
        }
      }, 35 * i);
    }
  };

  const runDijkstra = () => {
    if (isAnimating) return;
    // Reset visuals before running afresh
    clearVisuals();

    scheduleTimeout(() => {
      // Re-fetch start & finish references on the current grid
      const gridCopy = grid.map(row => row.map(node => ({ ...node, distance: Infinity, isVisited: false, previousNode: null })));
      const startNode = gridCopy[START_NODE_ROW][START_NODE_COL];
      const finishNode = gridCopy[FINISH_NODE_ROW][FINISH_NODE_COL];

      const visitedNodesInOrder = dijkstra(gridCopy, startNode, finishNode);
      const nodesInShortestPathOrder = getNodesInShortestPathOrder(finishNode);
      animateDijkstra(visitedNodesInOrder, nodesInShortestPathOrder);
    }, 50);
  };

  const clearVisuals = () => {
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const node = grid[r]?.[c];
        if (node) {
          const el = document.getElementById(`node-${r}-${c}`);
          if (el) {
            if (node.isStart) el.className = 'grid-node node-start';
            else if (node.isFinish) el.className = 'grid-node node-finish';
            else if (node.isWall) el.className = 'grid-node node-wall';
            else el.className = 'grid-node';
          }
        }
      }
    }
  };

  const resetDijkstraGrid = () => {
    if (isAnimating) return;
    initializeGrid();
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const el = document.getElementById(`node-${r}-${c}`);
        if (el) {
          if (r === START_NODE_ROW && c === START_NODE_COL) el.className = 'grid-node node-start';
          else if (r === FINISH_NODE_ROW && c === FINISH_NODE_COL) el.className = 'grid-node node-finish';
          else el.className = 'grid-node';
        }
      }
    }
  };

  // Node-Edge Graph animation (BFS / DFS)
  const resetGraph = () => {
    if (isAnimating) return;
    setGraphNodes(nodes => nodes.map(n => ({ ...n, state: 'normal' })));
    setGraphEdges(edges => edges.map(e => ({ ...e, state: 'normal' })));
  };

  const animateGraphTraversal = (traversalType) => {
    if (isAnimating) return;
    setIsAnimating(true);
    resetGraph();

    const nodesMap = graphNodes.map(n => n.id);
    const edgesMap = graphEdges.map(e => ({ source: e.source, target: e.target }));

    let anims = [];
    if (traversalType === 'bfs') {
      anims = getBfsAnimations(nodesMap, edgesMap, 1);
    } else {
      anims = getDfsAnimations(nodesMap, edgesMap, 1);
    }

    let delay = 0;
    for (let i = 0; i < anims.length; i++) {
      const step = anims[i];
      scheduleTimeout(() => {
        if (step.type === 'node-visited') {
          // Highlight Node
          setGraphNodes(prev => prev.map(n => n.id === step.id ? { ...n, state: 'visited' } : n));
        } else if (step.type === 'edge-traversed') {
          // Highlight Edge
          setGraphEdges(prev => prev.map(e =>
            (e.source === step.source && e.target === step.target) ||
              (e.source === step.target && e.target === step.source)
              ? { ...e, state: 'visited' }
              : e
          ));
        }

        if (i === anims.length - 1) {
          setIsAnimating(false);
        }
      }, delay);
      delay += 600; // slower transition for node graph traversal
    }
  };

  return (
    <div className="graphs-view">
      <div className="tab-header">
        <button
          className={`tab-btn ${activeTab === 'dijkstra' ? 'active' : ''}`}
          onClick={() => {
            if (activeTab !== 'dijkstra') { resetGraph(); resetDijkstraGrid(); }
            setActiveTab('dijkstra');
          }}
          disabled={isAnimating}
        >
          Grid Pathfinding (Dijkstra's)
        </button>
        <button
          className={`tab-btn ${activeTab === 'graph' ? 'active' : ''}`}
          onClick={() => {
            if (activeTab !== 'graph') { resetGraph(); resetDijkstraGrid(); }
            setActiveTab('graph');
          }}
          disabled={isAnimating}
        >
          Node Graph Traversal (BFS & DFS)
        </button>
      </div>

      {activeTab === 'dijkstra' ? (
        <div className="dijkstra-panel">
          <div className="panel-controls">
            <h2>Dijkstra's Pathfinding Grid</h2>
            <p className="controls-help">Click and drag inside the board to build walls/blockers. Restart to animate shortest path.</p>
            <div className="btn-row">
              <button className="btn btn-primary" onClick={runDijkstra} disabled={isAnimating}>
                Visualize Dijkstra
              </button>
              <button className="btn btn-action" onClick={resetDijkstraGrid} disabled={isAnimating}>
                Clear Board
              </button>
            </div>
            <div className="grid-legend">
              <div className="leg-item"><span className="leg-box start"></span> Start</div>
              <div className="leg-item"><span className="leg-box finish"></span> Target</div>
              <div className="leg-item"><span className="leg-box wall"></span> Wall</div>
              <div className="leg-item"><span className="leg-box visited"></span> Visited</div>
              <div className="leg-item"><span className="leg-box path"></span> Shortest Path</div>
            </div>
          </div>

          <div
            className="grid-board"
            onMouseLeave={handleMouseUp}
          >
            {grid.map((row, rIdx) => (
              <div key={rIdx} className="grid-row">
                {row.map((node, cIdx) => {
                  const { isStart, isFinish, isWall } = node;
                  let nodeClass = '';
                  if (isStart) nodeClass = 'node-start';
                  else if (isFinish) nodeClass = 'node-finish';
                  else if (isWall) nodeClass = 'node-wall';

                  return (
                    <div
                      key={cIdx}
                      id={`node-${node.row}-${node.col}`}
                      className={`grid-node ${nodeClass}`}
                      onMouseDown={() => handleMouseDown(node.row, node.col)}
                      onMouseEnter={() => handleMouseEnter(node.row, node.col)}
                      onMouseUp={handleMouseUp}
                    ></div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="graph-panel">
          <div className="panel-controls">
            <h2>Node Graph traversals</h2>
            <p className="controls-help">Visualize Breadth-First-Search and Depth-First-Search from starting Node A.</p>
            <div className="btn-row">
              <button className="btn btn-primary" onClick={() => animateGraphTraversal('bfs')} disabled={isAnimating}>
                Animate BFS
              </button>
              <button className="btn btn-primary" onClick={() => animateGraphTraversal('dfs')} disabled={isAnimating}>
                Animate DFS
              </button>
              <button className="btn btn-action" onClick={resetGraph} disabled={isAnimating}>
                Reset graph
              </button>
            </div>
          </div>

          <div className="svg-container">
            <svg width="650" height="300" className="graph-svg">
              {/* Render connector Edges */}
              {graphEdges.map((edge, idx) => {
                const sNode = graphNodes.find(n => n.id === edge.source);
                const tNode = graphNodes.find(n => n.id === edge.target);
                if (!sNode || !tNode) return null;

                const edgeClass = edge.state === 'visited' ? 'edge visited' : 'edge';
                return (
                  <line
                    key={idx}
                    x1={sNode.x}
                    y1={sNode.y}
                    x2={tNode.x}
                    y2={tNode.y}
                    className={edgeClass}
                  />
                );
              })}

              {/* Render Node circles */}
              {graphNodes.map(node => {
                let nodeClass = 'circle-node';
                if (node.state === 'visited') nodeClass = 'circle-node visited';
                return (
                  <g key={node.id} className="node-group">
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="22"
                      className={nodeClass}
                    />
                    <text
                      x={node.x}
                      y={node.y + 5}
                      className="node-label"
                      textAnchor="middle"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
