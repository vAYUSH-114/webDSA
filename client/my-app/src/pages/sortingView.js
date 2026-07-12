import React, { useState, useEffect, useRef } from 'react';
import { getBubbleSortAnimations, getMergeSortAnimations, getQuickSortAnimations } from '../algorithms/sorting.js';
import './sortingView.css';

export default function SortingView() {
  const [array, setArray] = useState([]);
  const [algorithm, setAlgorithm] = useState('bubble');
  const [speed, setSpeed] = useState(10); // ms
  const [isSorting, setIsSorting] = useState(false);
  const containerRef = useRef(null);

  // Generate a random array of size N
  const generateNewArray = (size = 60) => {
    if (isSorting) return;
    const newArray = [];
    for (let i = 0; i < size; i++) {
      newArray.push(Math.floor(Math.random() * 400) + 20); // values between 20 and 420
    }
    setArray(newArray);
    
    // Reset bar colors
    const bars = containerRef.current?.getElementsByClassName('array-bar');
    if (bars) {
      for (let i = 0; i < bars.length; i++) {
        bars[i].style.backgroundColor = '#6366f1';
      }
    }
  };

  useEffect(() => {
    generateNewArray();
  }, []);

  const timeoutsRef = useRef([]);

  const scheduleTimeout = (fn, delay) => {
    const id = setTimeout(fn, delay);
    timeoutsRef.current.push(id);
    return id;
  };

  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach(id => clearTimeout(id));
    };
  }, []);

  const handleSort = () => {
    if (isSorting) return;
    setIsSorting(true);

    let animations = [];
    const arrayCopy = array.slice();

    if (algorithm === 'bubble') {
      animations = getBubbleSortAnimations(arrayCopy);
    } else if (algorithm === 'merge') {
      animations = getMergeSortAnimations(arrayCopy);
    } else if (algorithm === 'quick') {
      animations = getQuickSortAnimations(arrayCopy);
    }

    animate(animations);
  };

  const animate = (animations) => {
    const bars = containerRef.current?.getElementsByClassName('array-bar') || [];
    let delay = 0;

    for (let i = 0; i < animations.length; i++) {
      const isCompareOrRevert = animations[i].type === 'compare' || animations[i].type === 'revert';
      const isOverwrite = animations[i].type === 'overwrite';
      const isSwap = animations[i].type === 'swap';

      scheduleTimeout(() => {
        if (isCompareOrRevert) {
          const [barOneIdx, barTwoIdx] = animations[i].indices;
          const color = animations[i].type === 'compare' ? '#ef4444' : '#6366f1'; // Red for comparisons, Indigo otherwise
          if (bars[barOneIdx]) bars[barOneIdx].style.backgroundColor = color;
          if (bars[barTwoIdx]) bars[barTwoIdx].style.backgroundColor = color;
        } else if (isOverwrite) {
          const { index, value } = animations[i];
          if (bars[index]) {
            bars[index].style.height = `${value}px`;
            bars[index].style.backgroundColor = '#a855f7'; // Purple override
          }
        } else if (isSwap) {
          const [barOneIdx, barTwoIdx] = animations[i].indices;
          const [valOne, valTwo] = animations[i].values;
          if (bars[barOneIdx]) {
            bars[barOneIdx].style.height = `${valTwo}px`;
            bars[barOneIdx].style.backgroundColor = '#fbbf24'; // Yellow swap
          }
          if (bars[barTwoIdx]) {
            bars[barTwoIdx].style.height = `${valOne}px`;
            bars[barTwoIdx].style.backgroundColor = '#fbbf24'; // Yellow swap
          }
        }

        // On last animation, change color of all bars to show completion
        if (i === animations.length - 1) {
          scheduleTimeout(() => {
            for (let k = 0; k < bars.length; k++) {
              bars[k].style.backgroundColor = '#10b981'; // Emerald/Green completed
            }
            setIsSorting(false);
          }, 300);
        }
      }, delay);

      delay += speed;
    }
  };

  return (
    <div className="sorting-view">
      <div className="view-header">
        <h2 className="view-title">Sorting algorithm visualizer</h2>
        <div className="control-bar">
          <div className="control-group">
            <label>Algortihm:</label>
            <select 
              value={algorithm} 
              onChange={(e) => setAlgorithm(e.target.value)}
              disabled={isSorting}
            >
              <option value="bubble">Bubble Sort</option>
              <option value="merge">Merge Sort</option>
              <option value="quick">Quick Sort</option>
            </select>
          </div>

          <div className="control-group">
            <label>Speed ({speed}ms):</label>
            <input 
              type="range" 
              min="2" 
              max="100" 
              value={speed} 
              onChange={(e) => setSpeed(Number(e.target.value))}
              disabled={isSorting}
            />
          </div>

          <button 
            className="btn btn-action" 
            onClick={() => generateNewArray(60)}
            disabled={isSorting}
          >
            Generate Array
          </button>
          
          <button 
            className="btn btn-sort" 
            onClick={handleSort}
            disabled={isSorting || array.length === 0}
          >
            {isSorting ? 'Sorting...' : 'Start Visualizing'}
          </button>
        </div>
      </div>

      <div className="chart-container" ref={containerRef}>
        {array.map((value, idx) => (
          <div 
            key={idx}
            className="array-bar"
            style={{ height: `${value}px`, backgroundColor: '#6366f1' }}
          ></div>
        ))}
      </div>

      <div className="legend">
        <div className="legend-item"><span className="dot current"></span> Normal</div>
        <div className="legend-item"><span className="dot compare"></span> Comparing</div>
        <div className="legend-item"><span className="dot swap"></span> Swapping / Moving</div>
        <div className="legend-item"><span className="dot done"></span> Sorted</div>
      </div>
    </div>
  );
}
