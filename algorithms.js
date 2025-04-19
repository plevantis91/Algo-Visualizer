// Algorithm implementations with step-by-step tracking
class AlgorithmVisualizer {
    constructor() {
        this.steps = [];
        this.currentStep = 0;
        this.isPlaying = false;
        this.speed = 5;
    }

    // Merge Sort Implementation
    mergeSort(arr, start = 0, end = arr.length - 1, level = 0) {
        if (start >= end) return;

        const mid = Math.floor((start + end) / 2);
        
        // Add step for division
        this.steps.push({
            type: 'divide',
            array: [...arr],
            left: start,
            right: end,
            mid: mid,
            level: level,
            description: `Dividing array from index ${start} to ${end} at midpoint ${mid}`
        });

        // Recursively sort left and right halves
        this.mergeSort(arr, start, mid, level + 1);
        this.mergeSort(arr, mid + 1, end, level + 1);

        // Merge the sorted halves
        this.merge(arr, start, mid, end, level);
    }

    merge(arr, start, mid, end, level) {
        const left = arr.slice(start, mid + 1);
        const right = arr.slice(mid + 1, end + 1);
        
        let i = 0, j = 0, k = start;

        // Add step for merging start
        this.steps.push({
            type: 'merge_start',
            array: [...arr],
            leftArray: [...left],
            rightArray: [...right],
            leftStart: start,
            rightStart: mid + 1,
            level: level,
            description: `Merging sorted halves from index ${start} to ${end}`
        });

        while (i < left.length && j < right.length) {
            // Add comparison step
            this.steps.push({
                type: 'compare',
                array: [...arr],
                leftIndex: start + i,
                rightIndex: mid + 1 + j,
                leftValue: left[i],
                rightValue: right[j],
                level: level,
                description: `Comparing ${left[i]} and ${right[j]}`
            });

            if (left[i] <= right[j]) {
                arr[k] = left[i];
                this.steps.push({
                    type: 'assign',
                    array: [...arr],
                    index: k,
                    value: left[i],
                    level: level,
                    description: `Assigning ${left[i]} to position ${k}`
                });
                i++;
            } else {
                arr[k] = right[j];
                this.steps.push({
                    type: 'assign',
                    array: [...arr],
                    index: k,
                    value: right[j],
                    level: level,
                    description: `Assigning ${right[j]} to position ${k}`
                });
                j++;
            }
            k++;
        }

        // Copy remaining elements
        while (i < left.length) {
            arr[k] = left[i];
            this.steps.push({
                type: 'assign',
                array: [...arr],
                index: k,
                value: left[i],
                level: level,
                description: `Copying remaining element ${left[i]} to position ${k}`
            });
            i++;
            k++;
        }

        while (j < right.length) {
            arr[k] = right[j];
            this.steps.push({
                type: 'assign',
                array: [...arr],
                index: k,
                value: right[j],
                level: level,
                description: `Copying remaining element ${right[j]} to position ${k}`
            });
            j++;
            k++;
        }

        // Add final merge step
        this.steps.push({
            type: 'merge_complete',
            array: [...arr],
            start: start,
            end: end,
            level: level,
            description: `Merge complete for range ${start} to ${end}`
        });
    }

    // Bubble Sort Implementation
    bubbleSort(arr) {
        const n = arr.length;
        
        for (let i = 0; i < n - 1; i++) {
            this.steps.push({
                type: 'pass_start',
                array: [...arr],
                pass: i + 1,
                description: `Starting pass ${i + 1} of ${n - 1}`
            });

            for (let j = 0; j < n - i - 1; j++) {
                this.steps.push({
                    type: 'compare',
                    array: [...arr],
                    leftIndex: j,
                    rightIndex: j + 1,
                    leftValue: arr[j],
                    rightValue: arr[j + 1],
                    description: `Comparing ${arr[j]} and ${arr[j + 1]}`
                });

                if (arr[j] > arr[j + 1]) {
                    // Swap elements
                    [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                    
                    this.steps.push({
                        type: 'swap',
                        array: [...arr],
                        leftIndex: j,
                        rightIndex: j + 1,
                        leftValue: arr[j],
                        rightValue: arr[j + 1],
                        description: `Swapping ${arr[j + 1]} and ${arr[j]}`
                    });
                } else {
                    this.steps.push({
                        type: 'no_swap',
                        array: [...arr],
                        leftIndex: j,
                        rightIndex: j + 1,
                        description: `No swap needed: ${arr[j]} <= ${arr[j + 1]}`
                    });
                }
            }

            this.steps.push({
                type: 'pass_complete',
                array: [...arr],
                pass: i + 1,
                sortedCount: i + 1,
                description: `Pass ${i + 1} complete. ${i + 1} elements sorted.`
            });
        }
    }

    // Quick Sort Implementation
    quickSort(arr, low = 0, high = arr.length - 1, level = 0) {
        if (low < high) {
            const pivotIndex = this.partition(arr, low, high, level);
            
            this.steps.push({
                type: 'partition_complete',
                array: [...arr],
                pivotIndex: pivotIndex,
                pivotValue: arr[pivotIndex],
                level: level,
                description: `Pivot ${arr[pivotIndex]} is in correct position at index ${pivotIndex}`
            });

            this.quickSort(arr, low, pivotIndex - 1, level + 1);
            this.quickSort(arr, pivotIndex + 1, high, level + 1);
        }
    }

    partition(arr, low, high, level) {
        const pivot = arr[high];
        
        this.steps.push({
            type: 'partition_start',
            array: [...arr],
            pivot: pivot,
            pivotIndex: high,
            low: low,
            high: high,
            level: level,
            description: `Partitioning array with pivot ${pivot}`
        });

        let i = low - 1;

        for (let j = low; j < high; j++) {
            this.steps.push({
                type: 'compare',
                array: [...arr],
                leftIndex: j,
                rightIndex: high,
                leftValue: arr[j],
                rightValue: pivot,
                level: level,
                description: `Comparing ${arr[j]} with pivot ${pivot}`
            });

            if (arr[j] <= pivot) {
                i++;
                if (i !== j) {
                    [arr[i], arr[j]] = [arr[j], arr[i]];
                    this.steps.push({
                        type: 'swap',
                        array: [...arr],
                        leftIndex: i,
                        rightIndex: j,
                        leftValue: arr[i],
                        rightValue: arr[j],
                        level: level,
                        description: `Swapping ${arr[j]} and ${arr[i]}`
                    });
                }
            }
        }

        [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
        this.steps.push({
            type: 'pivot_swap',
            array: [...arr],
            leftIndex: i + 1,
            rightIndex: high,
            level: level,
            description: `Moving pivot to final position`
        });

        return i + 1;
    }

    // Dijkstra's Algorithm Implementation
    dijkstra(graph, startNode) {
        const distances = {};
        const previous = {};
        const visited = new Set();
        const unvisited = new Set();

        // Initialize distances
        for (let node in graph) {
            distances[node] = node === startNode ? 0 : Infinity;
            previous[node] = null;
            unvisited.add(node);
        }

        this.steps.push({
            type: 'init',
            graph: JSON.parse(JSON.stringify(graph)),
            distances: {...distances},
            previous: {...previous},
            current: startNode,
            description: `Initializing distances. Starting from node ${startNode}`
        });

        while (unvisited.size > 0) {
            // Find unvisited node with minimum distance
            let currentNode = null;
            let minDistance = Infinity;

            for (let node of unvisited) {
                if (distances[node] < minDistance) {
                    minDistance = distances[node];
                    currentNode = node;
                }
            }

            if (currentNode === null) break;

            this.steps.push({
                type: 'visit',
                graph: JSON.parse(JSON.stringify(graph)),
                distances: {...distances},
                previous: {...previous},
                current: currentNode,
                visited: [...visited],
                description: `Visiting node ${currentNode} with distance ${distances[currentNode]}`
            });

            visited.add(currentNode);
            unvisited.delete(currentNode);

            // Update distances to neighbors
            for (let neighbor in graph[currentNode]) {
                if (!visited.has(neighbor)) {
                    const edgeWeight = graph[currentNode][neighbor];
                    const newDistance = distances[currentNode] + edgeWeight;

                    this.steps.push({
                        type: 'check_neighbor',
                        graph: JSON.parse(JSON.stringify(graph)),
                        distances: {...distances},
                        previous: {...previous},
                        current: currentNode,
                        neighbor: neighbor,
                        edgeWeight: edgeWeight,
                        currentDistance: distances[neighbor],
                        newDistance: newDistance,
                        description: `Checking neighbor ${neighbor} with edge weight ${edgeWeight}`
                    });

                    if (newDistance < distances[neighbor]) {
                        distances[neighbor] = newDistance;
                        previous[neighbor] = currentNode;

                        this.steps.push({
                            type: 'update_distance',
                            graph: JSON.parse(JSON.stringify(graph)),
                            distances: {...distances},
                            previous: {...previous},
                            current: currentNode,
                            neighbor: neighbor,
                            newDistance: newDistance,
                            description: `Updating distance to ${neighbor} to ${newDistance}`
                        });
                    } else {
                        this.steps.push({
                            type: 'no_update',
                            graph: JSON.parse(JSON.stringify(graph)),
                            distances: {...distances},
                            previous: {...previous},
                            current: currentNode,
                            neighbor: neighbor,
                            description: `No update needed for ${neighbor}`
                        });
                    }
                }
            }
        }

        this.steps.push({
            type: 'complete',
            graph: JSON.parse(JSON.stringify(graph)),
            distances: {...distances},
            previous: {...previous},
            description: `Dijkstra's algorithm complete. All shortest paths found.`
        });

        return { distances, previous };
    }

    // BFS Implementation
    bfs(graph, startNode) {
        const visited = new Set();
        const queue = [startNode];
        const result = [];

        this.steps.push({
            type: 'init',
            graph: JSON.parse(JSON.stringify(graph)),
            start: startNode,
            queue: [...queue],
            visited: [...visited],
            description: `Starting BFS from node ${startNode}`
        });

        while (queue.length > 0) {
            const currentNode = queue.shift();

            if (!visited.has(currentNode)) {
                visited.add(currentNode);
                result.push(currentNode);

                this.steps.push({
                    type: 'visit',
                    graph: JSON.parse(JSON.stringify(graph)),
                    current: currentNode,
                    queue: [...queue],
                    visited: [...visited],
                    result: [...result],
                    description: `Visiting node ${currentNode}`
                });

                // Add unvisited neighbors to queue
                for (let neighbor of graph[currentNode] || []) {
                    if (!visited.has(neighbor)) {
                        queue.push(neighbor);
                        this.steps.push({
                            type: 'enqueue',
                            graph: JSON.parse(JSON.stringify(graph)),
                            current: currentNode,
                            neighbor: neighbor,
                            queue: [...queue],
                            visited: [...visited],
                            description: `Adding neighbor ${neighbor} to queue`
                        });
                    }
                }
            }
        }

        this.steps.push({
            type: 'complete',
            graph: JSON.parse(JSON.stringify(graph)),
            result: [...result],
            visited: [...visited],
            description: `BFS complete. Visited nodes: ${result.join(', ')}`
        });

        return result;
    }

    // DFS Implementation
    dfs(graph, startNode, visited = new Set(), result = []) {
        if (visited.has(startNode)) return result;

        visited.add(startNode);
        result.push(startNode);

        this.steps.push({
            type: 'visit',
            graph: JSON.parse(JSON.stringify(graph)),
            current: startNode,
            visited: [...visited],
            result: [...result],
            description: `Visiting node ${startNode}`
        });

        for (let neighbor of graph[startNode] || []) {
            if (!visited.has(neighbor)) {
                this.steps.push({
                    type: 'explore',
                    graph: JSON.parse(JSON.stringify(graph)),
                    current: startNode,
                    neighbor: neighbor,
                    visited: [...visited],
                    result: [...result],
                    description: `Exploring neighbor ${neighbor} of ${startNode}`
                });
                this.dfs(graph, neighbor, visited, result);
            }
        }

        return result;
    }

    // Reset the visualizer
    reset() {
        this.steps = [];
        this.currentStep = 0;
        this.isPlaying = false;
    }

    // Get current step
    getCurrentStep() {
        return this.steps[this.currentStep] || null;
    }

    // Get next step
    nextStep() {
        if (this.currentStep < this.steps.length - 1) {
            this.currentStep++;
            return this.getCurrentStep();
        }
        return null;
    }

    // Get previous step
    previousStep() {
        if (this.currentStep > 0) {
            this.currentStep--;
            return this.getCurrentStep();
        }
        return null;
    }

    // Check if at the end
    isComplete() {
        return this.currentStep >= this.steps.length - 1;
    }

    // Check if at the beginning
    isAtStart() {
        return this.currentStep <= 0;
    }
}
