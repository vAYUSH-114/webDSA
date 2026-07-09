export function getBfsAnimations(nodes, edges, startNodeId) {
  const animations = [];
  const visitedNodes = new Set();
  const queue = [startNodeId];
  
  const adjList = buildAdjList(edges);
  
  visitedNodes.add(startNodeId);
  animations.push({ type: 'node-visited', id: startNodeId });
  
  while (queue.length > 0) {
    const currentId = queue.shift();
    const neighbors = adjList[currentId] || [];
    
    for (const neighborId of neighbors) {
      if (!visitedNodes.has(neighborId)) {
        visitedNodes.add(neighborId);
        // Animate edge then node
        animations.push({ type: 'edge-traversed', source: currentId, target: neighborId });
        animations.push({ type: 'node-visited', id: neighborId });
        queue.push(neighborId);
      }
    }
  }
  return animations;
}

export function getDfsAnimations(nodes, edges, startNodeId) {
  const animations = [];
  const visitedNodes = new Set();
  const adjList = buildAdjList(edges);
  
  function dfsHelper(currentId) {
    visitedNodes.add(currentId);
    animations.push({ type: 'node-visited', id: currentId });
    
    const neighbors = adjList[currentId] || [];
    for (const neighborId of neighbors) {
      if (!visitedNodes.has(neighborId)) {
        animations.push({ type: 'edge-traversed', source: currentId, target: neighborId });
        dfsHelper(neighborId);
      }
    }
  }
  
  dfsHelper(startNodeId);
  return animations;
}

function buildAdjList(edges) {
  const adjList = {};
  for (const edge of edges) {
    if (!adjList[edge.source]) adjList[edge.source] = [];
    if (!adjList[edge.target]) adjList[edge.target] = [];
    adjList[edge.source].push(edge.target);
    adjList[edge.target].push(edge.source); // undirected graph
  }
  return adjList;
}
