import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  getBubbleSortAnimations,
  getSelectionSortAnimations,
  getInsertionSortAnimations,
  getMergeSortAnimations,
  getQuickSortAnimations,
} from '../algorithms/sorting.js';
import './visualizer.css';
import './sortingView.css';

const ALGO_META = {
  bubble: {
    name: 'Bubble Sort',
    worst: 'O(N²)',
    best: 'O(N)',
    space: 'O(1)',
    stable: 'Yes',
    code: {
      js: [
        'for (let i = 0; i < n - 1; i++) {',
        '  for (let j = 0; j < n - i - 1; j++) {',
        '    if (arr[j] > arr[j + 1]) {',
        '      [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];',
        '    }',
        '  }',
        '}',
      ],
      py: [
        'for i in range(n - 1):',
        '    for j in range(n - i - 1):',
        '        if arr[j] > arr[j + 1]:',
        '            arr[j], arr[j + 1] = arr[j + 1], arr[j]',
        '        # continue pass',
      ],
      cpp: [
        'for (int i = 0; i < n - 1; i++) {',
        '  for (int j = 0; j < n - i - 1; j++) {',
        '    if (arr[j] > arr[j + 1]) {',
        '      swap(arr[j], arr[j + 1]);',
        '    }',
        '  }',
        '}',
      ],
    },
  },
  selection: {
    name: 'Selection Sort',
    worst: 'O(N²)',
    best: 'O(N²)',
    space: 'O(1)',
    stable: 'No',
    code: {
      js: [
        'for (let i = 0; i < n; i++) {',
        '  let minIdx = i;',
        '  for (let j = i + 1; j < n; j++)',
        '    if (arr[j] < arr[minIdx]) minIdx = j;',
        '  [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];',
        '}',
      ],
      py: [
        'for i in range(n):',
        '    min_idx = i',
        '    for j in range(i + 1, n):',
        '        if arr[j] < arr[min_idx]: min_idx = j',
        '    arr[i], arr[min_idx] = arr[min_idx], arr[i]',
      ],
      cpp: [
        'for (int i = 0; i < n; i++) {',
        '  int minIdx = i;',
        '  for (int j = i + 1; j < n; j++)',
        '    if (arr[j] < arr[minIdx]) minIdx = j;',
        '  swap(arr[i], arr[minIdx]);',
        '}',
      ],
    },
  },
  insertion: {
    name: 'Insertion Sort',
    worst: 'O(N²)',
    best: 'O(N)',
    space: 'O(1)',
    stable: 'Yes',
    code: {
      js: [
        'for (let i = 1; i < n; i++) {',
        '  let key = arr[i], j = i - 1;',
        '  while (j >= 0 && arr[j] > key) {',
        '    arr[j + 1] = arr[j]; j--;',
        '  } arr[j + 1] = key;',
        '}',
      ],
      py: [
        'for i in range(1, n):',
        '    key, j = arr[i], i - 1',
        '    while j >= 0 and arr[j] > key:',
        '        arr[j + 1] = arr[j]; j -= 1',
        '    arr[j + 1] = key',
      ],
      cpp: [
        'for (int i = 1; i < n; i++) {',
        '  int key = arr[i], j = i - 1;',
        '  while (j >= 0 && arr[j] > key) {',
        '    arr[j + 1] = arr[j]; j--;',
        '  } arr[j + 1] = key;',
        '}',
      ],
    },
  },
  merge: {
    name: 'Merge Sort',
    worst: 'O(N log N)',
    best: 'O(N log N)',
    space: 'O(N)',
    stable: 'Yes',
    code: {
      js: [
        'function mergeSort(l, r) {',
        '  if (l >= r) return; // split halves',
        '  while (i <= mid && j <= r) compare(i, j);',
        '  arr[k++] = smallerValue;',
        '  copyRemaining(leftOrRight);',
        '}',
      ],
      py: [
        'def merge_sort(l, r):',
        '    if l >= r: return  # split halves',
        '    while i <= mid and j <= r: compare(i, j)',
        '    arr[k] = smaller_value; k += 1',
        '    copy_remaining()',
      ],
      cpp: [
        'void mergeSort(int l, int r) {',
        '  if (l >= r) return; // split halves',
        '  while (i <= mid && j <= r) compare(i, j);',
        '  arr[k++] = smallerValue;',
        '  copyRemaining();',
        '}',
      ],
    },
  },
  quick: {
    name: 'Quick Sort',
    worst: 'O(N²)',
    best: 'O(N log N)',
    space: 'O(log N)',
    stable: 'No',
    code: {
      js: [
        'quickSort(l, p - 1); quickSort(p + 1, r);',
        'for (let i = l; i < r; i++) {',
        '  if (arr[i] < pivot) {',
        '    swap(arr[i], arr[pIdx++]);',
        '  } swap(arr[pIdx], arr[r]);',
        '}',
      ],
      py: [
        'quick_sort(l, p - 1); quick_sort(p + 1, r)',
        'for i in range(l, r):',
        '    if arr[i] < pivot:',
        '        arr[i], arr[p] = arr[p], arr[i]; p += 1',
        'arr[p], arr[r] = arr[r], arr[p]',
      ],
      cpp: [
        'quickSort(l, p - 1); quickSort(p + 1, r);',
        'for (int i = l; i < r; i++) {',
        '  if (arr[i] < pivot) {',
        '    swap(arr[i], arr[pIdx++]);',
        '  } swap(arr[pIdx], arr[r]);',
        '}',
      ],
    },
  },
};

function buildArray(size, preset) {
  const arr = [];
  if (preset === 'reversed') {
    for (let i = 0; i < size; i++) {
      arr.push(Math.round(12 + ((size - i) / size) * 86));
    }
  } else if (preset === 'nearly') {
    for (let i = 0; i < size; i++) {
      arr.push(Math.round(12 + ((i + 1) / size) * 86));
    }
    const swaps = Math.max(2, Math.floor(size * 0.12));
    for (let s = 0; s < swaps; s++) {
      const a = Math.floor(Math.random() * size);
      const b = Math.min(size - 1, Math.max(0, a + Math.floor(Math.random() * 5) - 2));
      [arr[a], arr[b]] = [arr[b], arr[a]];
    }
  } else if (preset === 'few') {
    const levels = [22, 40, 58, 76, 94];
    for (let i = 0; i < size; i++) {
      arr.push(levels[Math.floor(Math.random() * levels.length)]);
    }
  } else {
    for (let i = 0; i < size; i++) {
      arr.push(Math.floor(Math.random() * 88) + 12);
    }
  }
  return arr;
}

function getAnimationsFor(algo, arr) {
  const copy = arr.slice();
  if (algo === 'bubble') return getBubbleSortAnimations(copy);
  if (algo === 'selection') return getSelectionSortAnimations(copy);
  if (algo === 'insertion') return getInsertionSortAnimations(copy);
  if (algo === 'merge') return getMergeSortAnimations(copy);
  return getQuickSortAnimations(copy);
}

export default function SortingView() {
  const [algorithm, setAlgorithm] = useState('bubble');
  const [preset, setPreset] = useState('random');
  const [arraySize, setArraySize] = useState(32);
  const [speed, setSpeed] = useState(25);
  const [codeLang, setCodeLang] = useState('js');
  const [soundOn, setSoundOn] = useState(false);

  const [baseArray, setBaseArray] = useState(() => buildArray(32, 'random'));
  const [array, setArray] = useState(() => baseArray);
  const [barStates, setBarStates] = useState({});
  const [sortedSet, setSortedSet] = useState(() => new Set());
  const [status, setStatus] = useState('idle'); // idle | running | paused | done
  const [activeLine, setActiveLine] = useState(-1);
  const [actionMsg, setActionMsg] = useState('Press Play or Step to begin sorting.');
  const [actionTone, setActionTone] = useState('');
  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const [progress, setProgress] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [logs, setLogs] = useState([]);

  const animationsRef = useRef([]);
  const stepIdxRef = useRef(0);
  const timerRef = useRef(null);
  const startTimeRef = useRef(0);
  const elapsedAccumRef = useRef(0);
  const audioCtxRef = useRef(null);

  const playTone = useCallback(
    (value) => {
      if (!soundOn) return;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
        const ctx = audioCtxRef.current;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 180 + value * 5;
        gain.gain.value = 0.03;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.045);
      } catch {
        // Ignore audio errors on blocked autoplay
      }
    },
    [soundOn]
  );

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const resetPlayback = useCallback(
    (nextArray = baseArray) => {
      stopTimer();
      animationsRef.current = [];
      stepIdxRef.current = 0;
      elapsedAccumRef.current = 0;
      setArray(nextArray.slice());
      setBarStates({});
      setSortedSet(new Set());
      setStatus('idle');
      setActiveLine(-1);
      setActionMsg('Press Play or Step to begin sorting.');
      setActionTone('');
      setComparisons(0);
      setSwaps(0);
      setProgress(0);
      setElapsedMs(0);
      setLogs([]);
    },
    [baseArray, stopTimer]
  );

  const handleGenerate = useCallback(
    (nextSize = arraySize, nextPreset = preset) => {
      const fresh = buildArray(nextSize, nextPreset);
      setBaseArray(fresh);
      resetPlayback(fresh);
    },
    [arraySize, preset, resetPlayback]
  );

  useEffect(() => () => stopTimer(), [stopTimer]);

  const appendLog = useCallback((entry) => {
    setLogs((prev) => [entry, ...prev].slice(0, 18));
  }, []);

  const applyOneStep = useCallback(() => {
    if (animationsRef.current.length === 0) {
      animationsRef.current = getAnimationsFor(algorithm, array);
      stepIdxRef.current = 0;
    }

    const anims = animationsRef.current;
    const idx = stepIdxRef.current;

    if (idx >= anims.length) {
      setBarStates({});
      setSortedSet(new Set(array.map((_, i) => i)));
      setStatus('done');
      setProgress(100);
      setActiveLine(-1);
      setActionMsg(`${ALGO_META[algorithm].name} complete!`);
      setActionTone('done');
      appendLog(`Sorted all ${array.length} elements.`);
      stopTimer();
      return false;
    }

    const step = anims[idx];
    stepIdxRef.current = idx + 1;
    setProgress(Math.round(((idx + 1) / anims.length) * 100));
    if (step.line !== undefined) setActiveLine(step.line);

    if (step.type === 'compare') {
      const [a, b] = step.indices;
      setBarStates({ [a]: 'compare', [b]: 'compare' });
      setComparisons((c) => c + 1);
      const [va, vb] = step.values || [];
      setActionMsg(`Comparing arr[${a}] (${va ?? '—'}) and arr[${b}] (${vb ?? '—'})`);
      setActionTone('compare');
      if (va !== undefined) playTone(va);
      appendLog(`Compare [${a}] (${va ?? ''}) & [${b}] (${vb ?? ''})`);
    } else if (step.type === 'swap') {
      const [a, b] = step.indices;
      const [va, vb] = step.values;
      setArray((prev) => {
        const next = prev.slice();
        next[a] = vb;
        next[b] = va;
        return next;
      });
      setBarStates({ [a]: 'swap', [b]: 'swap' });
      setSwaps((s) => s + 1);
      setActionMsg(`Swapping arr[${a}] ↔ arr[${b}]`);
      setActionTone('swap');
      playTone(vb);
      appendLog(`Swap [${a}] ↔ [${b}]`);
    } else if (step.type === 'overwrite') {
      const { index, value } = step;
      setArray((prev) => {
        const next = prev.slice();
        next[index] = value;
        return next;
      });
      setBarStates({ [index]: 'swap' });
      setSwaps((s) => s + 1);
      setActionMsg(`Writing value ${value} at arr[${index}]`);
      setActionTone('swap');
      playTone(value);
      appendLog(`Write arr[${index}] = ${value}`);
    } else if (step.type === 'sorted') {
      setSortedSet((prev) => {
        const next = new Set(prev);
        next.add(step.index);
        return next;
      });
    } else if (step.type === 'revert') {
      setBarStates({});
    }

    if (stepIdxRef.current >= anims.length) {
      setBarStates({});
      setSortedSet(new Set(array.map((_, i) => i)));
      setStatus('done');
      setProgress(100);
      setActiveLine(-1);
      setActionMsg(`${ALGO_META[algorithm].name} complete!`);
      setActionTone('done');
      appendLog(`Finished ${ALGO_META[algorithm].name}.`);
      return false;
    }
    return true;
  }, [algorithm, array, appendLog, playTone, stopTimer]);

  // Run loop when status === 'running'
  useEffect(() => {
    if (status !== 'running') {
      stopTimer();
      return;
    }
    startTimeRef.current = performance.now();

    let cancelled = false;
    const tick = () => {
      if (cancelled) return;
      const hasMore = applyOneStep();
      setElapsedMs(elapsedAccumRef.current + (performance.now() - startTimeRef.current));
      if (hasMore) {
        timerRef.current = setTimeout(tick, speed);
      } else {
        elapsedAccumRef.current += performance.now() - startTimeRef.current;
      }
    };

    timerRef.current = setTimeout(tick, speed);
    return () => {
      cancelled = true;
      stopTimer();
    };
  }, [status, speed, applyOneStep, stopTimer]);

  const handlePlayPause = () => {
    if (status === 'running') {
      elapsedAccumRef.current += performance.now() - startTimeRef.current;
      setStatus('paused');
      setActionMsg('Paused — press Resume or Step.');
      setActionTone('');
    } else if (status === 'done') {
      resetPlayback(baseArray);
      setTimeout(() => setStatus('running'), 0);
    } else {
      if (animationsRef.current.length === 0) {
        animationsRef.current = getAnimationsFor(algorithm, array);
        stepIdxRef.current = 0;
      }
      setStatus('running');
    }
  };

  const handleStep = () => {
    if (status === 'running') return;
    if (status === 'done') return;
    setStatus('paused');
    applyOneStep();
  };

  const meta = ALGO_META[algorithm];
  const codeLines = meta.code[codeLang];

  return (
    <div className="viz-page">
      <div className="viz-container">
        <div className="viz-breadcrumb">
          <Link to="/dashboard">Dashboard</Link>
          <span>/</span>
          <span>Visualizers</span>
          <span>/</span>
          <span className="current">Sorting · {meta.name}</span>
        </div>

        <div className="viz-title-row">
          <h1 className="viz-title">Sorting Algorithm Visualizer</h1>
          <span className={`viz-status-pill ${status}`}>
            <span className="status-dot" />
            {status === 'idle' ? 'Ready' : status}
          </span>
          <button
            type="button"
            className={`viz-pill-btn ${soundOn ? 'active' : ''}`}
            onClick={() => setSoundOn((s) => !s)}
          >
            Audio: {soundOn ? 'ON' : 'OFF'}
          </button>
        </div>

        {/* Control Toolbar */}
        <div className="viz-toolbar">
          <div className="viz-control-block">
            <label className="viz-control-label" htmlFor="sort-algo">Algorithm</label>
            <select
              id="sort-algo"
              className="viz-select"
              value={algorithm}
              disabled={status === 'running'}
              onChange={(e) => {
                setAlgorithm(e.target.value);
                resetPlayback(baseArray);
              }}
            >
              {Object.entries(ALGO_META).map(([key, item]) => (
                <option key={key} value={key}>{item.name}</option>
              ))}
            </select>
          </div>

          <div className="viz-control-block">
            <span className="viz-control-label">Input Type</span>
            <div className="viz-chip-group">
              {[
                ['random', 'Random'],
                ['nearly', 'Nearly Sorted'],
                ['reversed', 'Reversed'],
                ['few', 'Few Unique'],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`viz-chip ${preset === key ? 'active' : ''}`}
                  disabled={status === 'running'}
                  onClick={() => {
                    setPreset(key);
                    handleGenerate(arraySize, key);
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="viz-control-block">
            <label className="viz-control-label" htmlFor="sort-size">Size ({arraySize})</label>
            <input
              id="sort-size"
              type="range"
              className="viz-range"
              min="10"
              max="60"
              value={arraySize}
              disabled={status === 'running'}
              onChange={(e) => {
                const next = Number(e.target.value);
                setArraySize(next);
                handleGenerate(next, preset);
              }}
            />
          </div>

          <div className="viz-control-block">
            <label className="viz-control-label" htmlFor="sort-speed">Speed ({speed}ms)</label>
            <input
              id="sort-speed"
              type="range"
              className="viz-range"
              min="5"
              max="120"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
            />
          </div>

          <div className="viz-btn-row">
            <button
              type="button"
              className="viz-btn"
              onClick={handleStep}
              disabled={status === 'running' || status === 'done'}
            >
              Step
            </button>
            <button
              type="button"
              className="viz-btn primary"
              onClick={handlePlayPause}
            >
              {status === 'running'
                ? 'Pause'
                : status === 'paused'
                ? 'Resume'
                : status === 'done'
                ? 'Replay'
                : 'Play'}
            </button>
            <button
              type="button"
              className="viz-btn"
              onClick={() => resetPlayback(baseArray)}
              disabled={status === 'idle'}
            >
              Reset
            </button>
            <button
              type="button"
              className="viz-btn"
              onClick={() => handleGenerate(arraySize, preset)}
              disabled={status === 'running'}
            >
              New Array
            </button>
          </div>
        </div>

        {/* Main 2-Column Stage */}
        <div className="viz-grid">
          <section className="viz-canvas-card">
            <div className={`viz-action-banner ${actionTone}`}>{actionMsg}</div>

            <div className="sort-stage">
              {array.map((value, idx) => {
                let stateClass = 'normal';
                if (sortedSet.has(idx)) stateClass = 'sorted';
                else if (barStates[idx]) stateClass = barStates[idx];
                return (
                  <div key={idx} className="sort-bar-col" title={`arr[${idx}] = ${value}`}>
                    <div
                      className={`sort-bar ${stateClass}`}
                      style={{ height: `${value}%` }}
                    />
                    {arraySize <= 24 && (
                      <span className="sort-bar-idx">{idx}</span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="viz-legend">
              <div className="viz-legend-item">
                <span className="viz-legend-dot" style={{ background: '#6366f1' }} /> Normal
              </div>
              <div className="viz-legend-item">
                <span className="viz-legend-dot" style={{ background: '#f43f5e' }} /> Comparing
              </div>
              <div className="viz-legend-item">
                <span className="viz-legend-dot" style={{ background: '#f59e0b' }} /> Swapping / Writing
              </div>
              <div className="viz-legend-item">
                <span className="viz-legend-dot" style={{ background: '#10b981' }} /> Sorted
              </div>
            </div>
          </section>

          <aside className="viz-insights-card">
            <h3 className="viz-insights-title">Insights &amp; Live Execution</h3>

            <div className="viz-insight-box">
              <h4>Complexity</h4>
              <div className="viz-complexity-grid">
                <div className="viz-complexity-item">
                  <span>Worst / Best</span>
                  <strong>{meta.worst}</strong>
                  <span style={{ color: '#94a3b8' }}>Best: {meta.best}</span>
                </div>
                <div className="viz-complexity-item">
                  <span>Space</span>
                  <strong>{meta.space}</strong>
                </div>
                <div className="viz-complexity-item">
                  <span>Stable</span>
                  <strong>{meta.stable}</strong>
                </div>
              </div>
            </div>

            <div className="viz-insight-box">
              <div className="viz-insight-box-head">
                <h4>Live Code Tracer</h4>
                <div className="viz-chip-group">
                  {[['js', 'JS'], ['py', 'Py'], ['cpp', 'C++']].map(([lang, label]) => (
                    <button
                      key={lang}
                      type="button"
                      className={`viz-chip ${codeLang === lang ? 'active' : ''}`}
                      style={{ padding: '3px 8px', fontSize: '11px' }}
                      onClick={() => setCodeLang(lang)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <pre className="viz-code-block">
                {codeLines.map((line, i) => (
                  <div
                    key={i}
                    className={`viz-code-line ${activeLine === i ? 'active' : ''}`}
                  >
                    <span className="viz-code-ln">{i + 1}</span>
                    <span>{line}</span>
                  </div>
                ))}
              </pre>
            </div>

            <div className="viz-insight-box">
              <h4>Real-Time Stats</h4>
              <div className="viz-stats-grid">
                <div className="viz-stat"><span>Comparisons</span><strong>{comparisons}</strong></div>
                <div className="viz-stat"><span>Swaps / Writes</span><strong>{swaps}</strong></div>
                <div className="viz-stat"><span>Elapsed</span><strong>{(elapsedMs / 1000).toFixed(2)}s</strong></div>
                <div className="viz-stat"><span>Progress</span><strong>{progress}%</strong></div>
              </div>
              <div className="viz-progress-track">
                <div className="viz-progress-fill" style={{ width: `${progress}%` }} />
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
