export function getBubbleSortAnimations(array) {
  const animations = [];
  const aux = array.slice();
  const n = aux.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      animations.push({
        type: 'compare',
        indices: [j, j + 1],
        values: [aux[j], aux[j + 1]],
        line: 2,
      });
      if (aux[j] > aux[j + 1]) {
        animations.push({
          type: 'swap',
          indices: [j, j + 1],
          values: [aux[j], aux[j + 1]],
          line: 3,
        });
        const temp = aux[j];
        aux[j] = aux[j + 1];
        aux[j + 1] = temp;
      }
      animations.push({ type: 'revert', indices: [j, j + 1], line: 1 });
    }
    animations.push({ type: 'sorted', index: n - i - 1, line: 0 });
  }
  if (n > 0) animations.push({ type: 'sorted', index: 0, line: 0 });
  return animations;
}

export function getSelectionSortAnimations(array) {
  const animations = [];
  const aux = array.slice();
  const n = aux.length;
  for (let i = 0; i < n; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      animations.push({
        type: 'compare',
        indices: [minIdx, j],
        values: [aux[minIdx], aux[j]],
        line: 2,
      });
      if (aux[j] < aux[minIdx]) {
        const prev = minIdx;
        minIdx = j;
        animations.push({ type: 'revert', indices: [prev, j], line: 3 });
      } else {
        animations.push({ type: 'revert', indices: [minIdx, j], line: 1 });
      }
    }
    if (minIdx !== i) {
      animations.push({
        type: 'swap',
        indices: [i, minIdx],
        values: [aux[i], aux[minIdx]],
        line: 4,
      });
      const temp = aux[i];
      aux[i] = aux[minIdx];
      aux[minIdx] = temp;
      animations.push({ type: 'revert', indices: [i, minIdx], line: 0 });
    }
    animations.push({ type: 'sorted', index: i, line: 0 });
  }
  return animations;
}

export function getInsertionSortAnimations(array) {
  const animations = [];
  const aux = array.slice();
  const n = aux.length;
  for (let i = 1; i < n; i++) {
    const key = aux[i];
    let j = i - 1;
    while (j >= 0) {
      animations.push({
        type: 'compare',
        indices: [j, j + 1],
        values: [aux[j], key],
        line: 2,
      });
      if (aux[j] > key) {
        animations.push({ type: 'overwrite', index: j + 1, value: aux[j], line: 3 });
        aux[j + 1] = aux[j];
        animations.push({ type: 'revert', indices: [j, j + 1], line: 2 });
        j--;
      } else {
        animations.push({ type: 'revert', indices: [j, j + 1], line: 4 });
        break;
      }
    }
    aux[j + 1] = key;
    animations.push({ type: 'overwrite', index: j + 1, value: key, line: 4 });
  }
  return animations;
}

export function getMergeSortAnimations(array) {
  const animations = [];
  if (array.length <= 1) return animations;
  const mainArray = array.slice();
  const auxiliaryArray = array.slice();
  mergeSortHelper(mainArray, 0, mainArray.length - 1, auxiliaryArray, animations);
  return animations;
}

function mergeSortHelper(mainArray, startIdx, endIdx, auxiliaryArray, animations) {
  if (startIdx === endIdx) return;
  const middleIdx = Math.floor((startIdx + endIdx) / 2);
  mergeSortHelper(auxiliaryArray, startIdx, middleIdx, mainArray, animations);
  mergeSortHelper(auxiliaryArray, middleIdx + 1, endIdx, mainArray, animations);
  doMerge(mainArray, startIdx, middleIdx, endIdx, auxiliaryArray, animations);
}

function doMerge(mainArray, startIdx, middleIdx, endIdx, auxiliaryArray, animations) {
  let k = startIdx;
  let i = startIdx;
  let j = middleIdx + 1;
  while (i <= middleIdx && j <= endIdx) {
    animations.push({
      type: 'compare',
      indices: [i, j],
      values: [auxiliaryArray[i], auxiliaryArray[j]],
      line: 2,
    });
    animations.push({ type: 'revert', indices: [i, j], line: 2 });
    if (auxiliaryArray[i] <= auxiliaryArray[j]) {
      animations.push({ type: 'overwrite', index: k, value: auxiliaryArray[i], line: 3 });
      mainArray[k++] = auxiliaryArray[i++];
    } else {
      animations.push({ type: 'overwrite', index: k, value: auxiliaryArray[j], line: 3 });
      mainArray[k++] = auxiliaryArray[j++];
    }
  }
  while (i <= middleIdx) {
    animations.push({ type: 'compare', indices: [i, i], values: [auxiliaryArray[i], auxiliaryArray[i]], line: 4 });
    animations.push({ type: 'revert', indices: [i, i], line: 4 });
    animations.push({ type: 'overwrite', index: k, value: auxiliaryArray[i], line: 4 });
    mainArray[k++] = auxiliaryArray[i++];
  }
  while (j <= endIdx) {
    animations.push({ type: 'compare', indices: [j, j], values: [auxiliaryArray[j], auxiliaryArray[j]], line: 4 });
    animations.push({ type: 'revert', indices: [j, j], line: 4 });
    animations.push({ type: 'overwrite', index: k, value: auxiliaryArray[j], line: 4 });
    mainArray[k++] = auxiliaryArray[j++];
  }
}

export function getQuickSortAnimations(array) {
  const animations = [];
  const aux = array.slice();
  quickSortHelper(aux, 0, aux.length - 1, animations);
  return animations;
}

function quickSortHelper(arr, start, end, animations) {
  if (start >= end) {
    if (start === end && start >= 0 && start < arr.length) {
      animations.push({ type: 'sorted', index: start, line: 0 });
    }
    return;
  }
  const pivotIdx = partition(arr, start, end, animations);
  animations.push({ type: 'sorted', index: pivotIdx, line: 0 });
  quickSortHelper(arr, start, pivotIdx - 1, animations);
  quickSortHelper(arr, pivotIdx + 1, end, animations);
}

function partition(arr, start, end, animations) {
  const pivotValue = arr[end];
  let pivotIdx = start;
  for (let i = start; i < end; i++) {
    animations.push({
      type: 'compare',
      indices: [i, end],
      values: [arr[i], pivotValue],
      line: 2,
    });
    if (arr[i] < pivotValue) {
      animations.push({
        type: 'swap',
        indices: [i, pivotIdx],
        values: [arr[i], arr[pivotIdx]],
        line: 3,
      });
      const temp = arr[i];
      arr[i] = arr[pivotIdx];
      arr[pivotIdx] = temp;
      pivotIdx++;
    }
    animations.push({ type: 'revert', indices: [i, end], line: 1 });
  }
  animations.push({
    type: 'swap',
    indices: [pivotIdx, end],
    values: [arr[pivotIdx], arr[end]],
    line: 4,
  });
  const temp = arr[pivotIdx];
  arr[pivotIdx] = arr[end];
  arr[end] = temp;
  return pivotIdx;
}
