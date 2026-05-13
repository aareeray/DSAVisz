import { AlgorithmVisualization, VisualizationState } from '../types';

const generateStates = (input: number[]): VisualizationState[] => {
  const states: VisualizationState[] = [];
  const arr = [...input];
  const n = arr.length;
  const sorted: number[] = [];

  states.push({
    data: [...arr],
    highlights: { sorted: [] },
    codeLineIndex: 0,
    description: `Starting Bubble Sort with array [${arr.join(', ')}]`,
  });

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;

    states.push({
      data: [...arr],
      highlights: { sorted: [...sorted] },
      codeLineIndex: 1,
      description: `Pass ${i + 1}: Iterating through unsorted portion`,
    });

    for (let j = 0; j < n - i - 1; j++) {
      // Comparing
      states.push({
        data: [...arr],
        highlights: { comparing: [j, j + 1], sorted: [...sorted] },
        codeLineIndex: 3,
        description: `Comparing arr[${j}]=${arr[j]} with arr[${j + 1}]=${arr[j + 1]}`,
      });

      if (arr[j] > arr[j + 1]) {
        // Swap
        states.push({
          data: [...arr],
          highlights: { swapping: [j, j + 1], sorted: [...sorted] },
          codeLineIndex: 4,
          description: `${arr[j]} > ${arr[j + 1]}, swapping elements`,
        });

        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;

        states.push({
          data: [...arr],
          highlights: { swapping: [j, j + 1], sorted: [...sorted] },
          codeLineIndex: 5,
          description: `Swapped! Array is now [${arr.join(', ')}]`,
        });
      } else {
        states.push({
          data: [...arr],
          highlights: { comparing: [j, j + 1], sorted: [...sorted] },
          codeLineIndex: 7,
          description: `${arr[j]} <= ${arr[j + 1]}, no swap needed`,
        });
      }
    }

    sorted.unshift(n - 1 - i);

    states.push({
      data: [...arr],
      highlights: { sorted: [...sorted] },
      codeLineIndex: 9,
      description: `Pass ${i + 1} complete. Element ${arr[n - 1 - i]} is in final position.`,
    });

    if (!swapped) {
      // Array is already sorted
      for (let k = 0; k < n; k++) {
        if (!sorted.includes(k)) sorted.push(k);
      }
      states.push({
        data: [...arr],
        highlights: { sorted: [...sorted] },
        codeLineIndex: 10,
        description: `No swaps in this pass - array is sorted! Early termination.`,
      });
      break;
    }
  }

  // Mark all as sorted at the end
  const allIndices = Array.from({ length: n }, (_, i) => i);
  states.push({
    data: [...arr],
    highlights: { sorted: allIndices },
    codeLineIndex: 12,
    description: `Bubble Sort complete! Sorted array: [${arr.join(', ')}]`,
  });

  return states;
};

export const bubbleSort: AlgorithmVisualization = {
  slug: 'bubble-sort',
  name: 'Bubble Sort',
  category: 'Sorting',
  description: 'A simple comparison-based sorting algorithm that repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order.',
  longDescription: `Bubble Sort is one of the simplest sorting algorithms. It works by repeatedly stepping through the array, comparing each pair of adjacent elements, and swapping them if they are in the wrong order. The pass through the array is repeated until no swaps are needed, indicating the array is sorted.

The algorithm gets its name because smaller elements "bubble" to the top of the list. While simple to understand and implement, Bubble Sort is not suitable for large datasets as its average and worst-case time complexity is O(n²).

An optimization is to track whether any swaps occurred during a pass. If no swaps occurred, the array is already sorted and we can terminate early.`,
  complexity: {
    timeBest: 'O(n)',
    timeAverage: 'O(n²)',
    timeWorst: 'O(n²)',
    space: 'O(1)',
  },
  codeSamples: [
    {
      language: 'Pseudocode',
      code: `function bubbleSort(arr):
  for i from 0 to n-1:
    swapped = false
    for j from 0 to n-i-2:
      if arr[j] > arr[j+1]:
        swap(arr[j], arr[j+1])
        swapped = true
      end if
    end for
    // Element at n-1-i is now in place
    if not swapped:
      break  // Array is sorted
    end if
  end for
  return arr`,
    },
    {
      language: 'JavaScript',
      code: `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j+1]] = [arr[j+1], arr[j]];
        swapped = true;
      }
    }
    // Element bubbled to correct position
    if (!swapped) break;
  }
  return arr;
}`,
    },
    {
      language: 'Python',
      code: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]
                swapped = True
        # Element at n-1-i is in place
        if not swapped:
            break
    return arr`,
    },
    {
      language: 'C++',
      code: `void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        // Element bubbled to final position
        if (!swapped) break;
    }
}`,
    },
  ],
  defaultInput: [64, 34, 25, 12, 22, 11, 90],
  generateStates,
  inputType: 'array',
  inputConstraints: {
    minLength: 2,
    maxLength: 20,
    minValue: 1,
    maxValue: 999,
  },
};
