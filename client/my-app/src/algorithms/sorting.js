export function getBubbleSortAnimations(array) {
  const animations = [];
  const aux = array.slice();
  for (let i = 0; i < aux.length - 1; i++) {
    for (let j = 0; j < aux.length - i - 1; j++) {
      animations.push({ type: 'compare', indices: [j, j + 1] });
      if (aux[j] > aux[j + 1]) {
        animations.push({ type: 'swap', indices: [j, j + 1], values: [aux[j], aux[j+1]] });
        let temp = aux[j];
        aux[j] = aux[j + 1];
        aux[j + 1] = temp;
      }
      animations.push({ type: 'revert', indices: [j, j + 1] });
    }
  }
  return animations;
}

export function getMergeSortAnimations(array) {
  const animations = [];
  if (array.length <= 1) return animations;
  const auxiliaryArray = array.slice();
  mergeSortHelper(array, 0, array.length - 1, auxiliaryArray, animations);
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
    animations.push({ type: 'compare', indices: [i, j] });
    animations.push({ type: 'revert', indices: [i, j] });
    if (auxiliaryArray[i] <= auxiliaryArray[j]) {
      animations.push({ type: 'overwrite', index: k, value: auxiliaryArray[i] });
      mainArray[k++] = auxiliaryArray[i++];
    } else {
      animations.push({ type: 'overwrite', index: k, value: auxiliaryArray[j] });
      mainArray[k++] = auxiliaryArray[j++];
    }
  }
  while (i <= middleIdx) {
    animations.push({ type: 'compare', indices: [i, i] });
    animations.push({ type: 'revert', indices: [i, i] });
    animations.push({ type: 'overwrite', index: k, value: auxiliaryArray[i] });
    mainArray[k++] = auxiliaryArray[i++];
  }
  while (j <= endIdx) {
    animations.push({ type: 'compare', indices: [j, j] });
    animations.push({ type: 'revert', indices: [j, j] });
    animations.push({ type: 'overwrite', index: k, value: auxiliaryArray[j] });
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
  if (start >= end) return;
  const pivotIdx = partition(arr, start, end, animations);
  quickSortHelper(arr, start, pivotIdx - 1, animations);
  quickSortHelper(arr, pivotIdx + 1, end, animations);
}

function partition(arr, start, end, animations) {
  const pivotValue = arr[end];
  let pivotIdx = start;
  for (let i = start; i < end; i++) {
    animations.push({ type: 'compare', indices: [i, end] });
    animations.push({ type: 'revert', indices: [i, end] });
    if (arr[i] < pivotValue) {
      animations.push({ type: 'swap', indices: [i, pivotIdx], values: [arr[i], arr[pivotIdx]] });
      let temp = arr[i];
      arr[i] = arr[pivotIdx];
      arr[pivotIdx] = temp;
      pivotIdx++;
    }
  }
  animations.push({ type: 'swap', indices: [pivotIdx, end], values: [arr[pivotIdx], arr[end]] });
  let temp = arr[pivotIdx];
  arr[pivotIdx] = arr[end];
  arr[end] = temp;
  return pivotIdx;
}
