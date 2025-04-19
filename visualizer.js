// Visualization engine for different algorithm types
class Visualizer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.currentVisualization = null;
        this.algorithmInfo = {
            'merge-sort': {
                name: 'Merge Sort',
                description: 'A divide-and-conquer algorithm that divides the array into two halves, sorts them separately, and then merges them back together.',
                complexity: 'Time: O(n log n), Space: O(n)',
                bestCase: 'O(n log n)',
                worstCase: 'O(n log n)',
                averageCase: 'O(n log n)'
            },
            'bubble-sort': {
                name: 'Bubble Sort',
                description: 'A simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.',
                complexity: 'Time: O(n²), Space: O(1)',
                bestCase: 'O(n)',
                worstCase: 'O(n²)',
                averageCase: 'O(n²)'
            },
            'quick-sort': {
                name: 'Quick Sort',
                description: 'A divide-and-conquer algorithm that picks a pivot element and partitions the array around the pivot.',
                complexity: 'Time: O(n log n), Space: O(log n)',
                bestCase: 'O(n log n)',
                worstCase: 'O(n²)',
                averageCase: 'O(n log n)'
            },
            'dijkstra': {
                name: "Dijkstra's Algorithm",
                description: 'Finds the shortest path between nodes in a weighted graph from a source node to all other nodes.',
                complexity: 'Time: O((V + E) log V), Space: O(V)',
                bestCase: 'O((V + E) log V)',
                worstCase: 'O((V + E) log V)',
                averageCase: 'O((V + E) log V)'
            },
            'bfs': {
                name: 'Breadth-First Search',
                description: 'Explores all nodes at the present depth before moving on to nodes at the next depth level.',
                complexity: 'Time: O(V + E), Space: O(V)',
                bestCase: 'O(V + E)',
                worstCase: 'O(V + E)',
                averageCase: 'O(V + E)'
            },
            'dfs': {
                name: 'Depth-First Search',
                description: 'Explores as far as possible along each branch before backtracking.',
                complexity: 'Time: O(V + E), Space: O(V)',
                bestCase: 'O(V + E)',
                worstCase: 'O(V + E)',
                averageCase: 'O(V + E)'
            }
        };
    }

    // Clear the visualization area
    clear() {
        this.container.innerHTML = '';
        this.currentVisualization = null;
    }

    // Visualize array-based algorithms
    visualizeArray(step, algorithm) {
        if (!step || !step.array) return;

        this.clear();
        const arrayContainer = document.createElement('div');
        arrayContainer.className = 'array-container';

        step.array.forEach((value, index) => {
            const element = document.createElement('div');
            element.className = 'array-element';
            element.textContent = value;
            element.style.height = `${Math.max(30, value * 4)}px`;

            // Apply visual states based on step type
            this.applyArrayVisualState(element, step, index, algorithm);

            arrayContainer.appendChild(element);
        });

        this.container.appendChild(arrayContainer);
        this.currentVisualization = 'array';
    }

    // Apply visual states to array elements
    applyArrayVisualState(element, step, index, algorithm) {
        // Remove all state classes
        element.classList.remove('comparing', 'swapping', 'sorted', 'pivot');

        switch (step.type) {
            case 'compare':
                if (index === step.leftIndex || index === step.rightIndex) {
                    element.classList.add('comparing');
                }
                break;
            case 'swap':
                if (index === step.leftIndex || index === step.rightIndex) {
                    element.classList.add('swapping');
                }
                break;
            case 'assign':
                if (index === step.index) {
                    element.classList.add('swapping');
                }
                break;
            case 'pivot_swap':
                if (index === step.leftIndex || index === step.rightIndex) {
                    element.classList.add('swapping');
                }
                break;
            case 'partition_complete':
                if (index === step.pivotIndex) {
                    element.classList.add('pivot');
                }
                break;
        }

        // For merge sort, show sorted sections
        if (algorithm === 'merge-sort' && step.type === 'merge_complete') {
            for (let i = step.start; i <= step.end; i++) {
                if (i < step.array.length) {
                    const sortedElement = this.container.querySelector(`.array-element:nth-child(${i + 1})`);
                    if (sortedElement) {
                        sortedElement.classList.add('sorted');
                    }
                }
            }
        }
    }

    // Visualize graph-based algorithms
    visualizeGraph(step, algorithm) {
        if (!step || !step.graph) return;

        this.clear();
        const graphContainer = document.createElement('div');
        graphContainer.className = 'graph-container';
        graphContainer.style.position = 'relative';
        graphContainer.style.width = '100%';
        graphContainer.style.height = '400px';

        // Create nodes
        const nodes = Object.keys(step.graph);
        const nodePositions = this.calculateNodePositions(nodes, graphContainer);

        // Create edges first (so they appear behind nodes)
        this.createEdges(step.graph, nodePositions, graphContainer, step);

        // Create nodes
        this.createNodes(nodes, nodePositions, graphContainer, step, algorithm);

        this.container.appendChild(graphContainer);
        this.currentVisualization = 'graph';
    }

    // Calculate positions for graph nodes
    calculateNodePositions(nodes, container) {
        const positions = {};
        const centerX = 200;
        const centerY = 200;
        const radius = 150;

        if (nodes.length === 1) {
            positions[nodes[0]] = { x: centerX, y: centerY };
        } else {
            nodes.forEach((node, index) => {
                const angle = (2 * Math.PI * index) / nodes.length;
                positions[node] = {
                    x: centerX + radius * Math.cos(angle),
                    y: centerY + radius * Math.sin(angle)
                };
            });
        }

        return positions;
    }

    // Create graph edges
    createEdges(graph, positions, container, step) {
        for (let from in graph) {
            for (let to in graph[from]) {
                const edge = document.createElement('div');
                edge.className = 'edge';
                
                const fromPos = positions[from];
                const toPos = positions[to];
                
                const length = Math.sqrt(
                    Math.pow(toPos.x - fromPos.x, 2) + Math.pow(toPos.y - fromPos.y, 2)
                );
                
                const angle = Math.atan2(toPos.y - fromPos.y, toPos.x - fromPos.x);
                
                edge.style.width = `${length}px`;
                edge.style.left = `${fromPos.x}px`;
                edge.style.top = `${fromPos.y}px`;
                edge.style.transform = `rotate(${angle}rad)`;
                
                // Apply visual states
                this.applyEdgeVisualState(edge, step, from, to);
                
                container.appendChild(edge);
            }
        }
    }

    // Apply visual states to edges
    applyEdgeVisualState(edge, step, from, to) {
        edge.classList.remove('visited', 'path');

        if (step.type === 'update_distance' && step.neighbor === to && step.current === from) {
            edge.classList.add('visited');
        } else if (step.type === 'check_neighbor' && step.neighbor === to && step.current === from) {
            edge.classList.add('visited');
        }
    }

    // Create graph nodes
    createNodes(nodes, positions, container, step, algorithm) {
        nodes.forEach(node => {
            const nodeElement = document.createElement('div');
            nodeElement.className = 'node';
            nodeElement.textContent = node;
            nodeElement.style.left = `${positions[node].x - 20}px`;
            nodeElement.style.top = `${positions[node].y - 20}px`;

            // Apply visual states
            this.applyNodeVisualState(nodeElement, step, node, algorithm);

            container.appendChild(nodeElement);
        });
    }

    // Apply visual states to nodes
    applyNodeVisualState(nodeElement, step, node, algorithm) {
        nodeElement.classList.remove('visited', 'current', 'path');

        switch (step.type) {
            case 'visit':
                if (node === step.current) {
                    nodeElement.classList.add('current');
                }
                if (step.visited && step.visited.includes(node)) {
                    nodeElement.classList.add('visited');
                }
                break;
            case 'check_neighbor':
            case 'update_distance':
                if (node === step.current) {
                    nodeElement.classList.add('current');
                }
                if (node === step.neighbor) {
                    nodeElement.classList.add('visited');
                }
                break;
            case 'enqueue':
                if (node === step.neighbor) {
                    nodeElement.classList.add('visited');
                }
                break;
        }
    }

    // Update algorithm information panel
    updateAlgorithmInfo(algorithm) {
        const info = this.algorithmInfo[algorithm];
        if (!info) return;

        const descriptionEl = document.getElementById('algorithm-description');
        const complexityEl = document.getElementById('complexity-info');

        if (descriptionEl) {
            descriptionEl.innerHTML = `
                <h4>${info.name}</h4>
                <p>${info.description}</p>
            `;
        }

        if (complexityEl) {
            complexityEl.innerHTML = `
                <h4>Complexity Analysis</h4>
                <p><strong>Time Complexity:</strong> ${info.complexity}</p>
                <p><strong>Best Case:</strong> ${info.bestCase}</p>
                <p><strong>Average Case:</strong> ${info.averageCase}</p>
                <p><strong>Worst Case:</strong> ${info.worstCase}</p>
            `;
        }
    }

    // Update step information
    updateStepInfo(step) {
        const stepInfoEl = document.getElementById('step-info');
        if (stepInfoEl && step) {
            stepInfoEl.innerHTML = `
                <h4>Current Step</h4>
                <p><strong>Type:</strong> ${step.type.replace('_', ' ').toUpperCase()}</p>
                <p><strong>Description:</strong> ${step.description}</p>
                ${step.level !== undefined ? `<p><strong>Recursion Level:</strong> ${step.level}</p>` : ''}
            `;
        }
    }

    // Main visualization method
    visualize(step, algorithm) {
        if (!step) return;

        // Update step information
        this.updateStepInfo(step);

        // Determine visualization type based on algorithm
        if (['merge-sort', 'bubble-sort', 'quick-sort'].includes(algorithm)) {
            this.visualizeArray(step, algorithm);
        } else if (['dijkstra', 'bfs', 'dfs'].includes(algorithm)) {
            this.visualizeGraph(step, algorithm);
        }
    }

    // Generate sample data for different algorithms
    generateSampleData(algorithm) {
        switch (algorithm) {
            case 'merge-sort':
            case 'bubble-sort':
            case 'quick-sort':
                return [5, 2, 8, 1, 9, 3, 7, 4, 6];
            case 'dijkstra':
            case 'bfs':
            case 'dfs':
                return {
                    'A': { 'B': 4, 'C': 2 },
                    'B': { 'A': 4, 'C': 1, 'D': 5 },
                    'C': { 'A': 2, 'B': 1, 'D': 8, 'E': 10 },
                    'D': { 'B': 5, 'C': 8, 'E': 2 },
                    'E': { 'C': 10, 'D': 2 }
                };
            default:
                return [];
        }
    }

    // Parse input data
    parseInputData(input, algorithm) {
        if (['merge-sort', 'bubble-sort', 'quick-sort'].includes(algorithm)) {
            // Parse array input
            const numbers = input.split(',').map(n => parseInt(n.trim())).filter(n => !isNaN(n));
            return numbers.length > 0 ? numbers : this.generateSampleData(algorithm);
        } else if (['dijkstra', 'bfs', 'dfs'].includes(algorithm)) {
            // For graph algorithms, use sample data for now
            // In a real implementation, you'd parse graph input
            return this.generateSampleData(algorithm);
        }
        return [];
    }
}
