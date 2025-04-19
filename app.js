// Main application controller
class AlgoVisApp {
    constructor() {
        this.algorithmVisualizer = new AlgorithmVisualizer();
        this.visualizer = new Visualizer('visualization');
        this.currentAlgorithm = 'merge-sort';
        this.currentData = [];
        this.isPlaying = false;
        this.playInterval = null;
        
        this.initializeEventListeners();
        this.updateAlgorithmInfo();
    }

    initializeEventListeners() {
        // Algorithm selection
        document.getElementById('algorithm').addEventListener('change', (e) => {
            this.currentAlgorithm = e.target.value;
            this.updateAlgorithmInfo();
            this.resetVisualization();
        });

        // Data input
        document.getElementById('data-input').addEventListener('input', (e) => {
            this.currentData = this.visualizer.parseInputData(e.target.value, this.currentAlgorithm);
        });

        // Generate random data
        document.getElementById('generate-random').addEventListener('click', () => {
            this.generateRandomData();
        });

        // Control buttons
        document.getElementById('start-btn').addEventListener('click', () => {
            this.startAlgorithm();
        });

        document.getElementById('step-btn').addEventListener('click', () => {
            this.stepForward();
        });

        document.getElementById('play-btn').addEventListener('click', () => {
            this.playAlgorithm();
        });

        document.getElementById('pause-btn').addEventListener('click', () => {
            this.pauseAlgorithm();
        });

        document.getElementById('reset-btn').addEventListener('click', () => {
            this.resetVisualization();
        });

        // Speed control
        document.getElementById('speed').addEventListener('input', (e) => {
            this.algorithmVisualizer.speed = parseInt(e.target.value);
            document.getElementById('speed-value').textContent = e.target.value;
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case ' ':
                    e.preventDefault();
                    if (this.isPlaying) {
                        this.pauseAlgorithm();
                    } else {
                        this.playAlgorithm();
                    }
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    this.stepForward();
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    this.stepBackward();
                    break;
                case 'r':
                case 'R':
                    e.preventDefault();
                    this.resetVisualization();
                    break;
            }
        });
    }

    updateAlgorithmInfo() {
        this.visualizer.updateAlgorithmInfo(this.currentAlgorithm);
    }

    generateRandomData() {
        if (['merge-sort', 'bubble-sort', 'quick-sort'].includes(this.currentAlgorithm)) {
            // Generate random array
            const size = Math.floor(Math.random() * 8) + 5; // 5-12 elements
            const data = Array.from({length: size}, () => Math.floor(Math.random() * 20) + 1);
            this.currentData = data;
            document.getElementById('data-input').value = data.join(', ');
        } else if (['dijkstra', 'bfs', 'dfs'].includes(this.currentAlgorithm)) {
            // Use predefined graph for now
            this.currentData = this.visualizer.generateSampleData(this.currentAlgorithm);
            document.getElementById('data-input').value = 'Sample graph loaded';
        }
    }

    startAlgorithm() {
        if (this.currentData.length === 0) {
            this.currentData = this.visualizer.generateSampleData(this.currentAlgorithm);
        }

        this.algorithmVisualizer.reset();
        
        // Run the selected algorithm
        switch (this.currentAlgorithm) {
            case 'merge-sort':
                this.algorithmVisualizer.mergeSort([...this.currentData]);
                break;
            case 'bubble-sort':
                this.algorithmVisualizer.bubbleSort([...this.currentData]);
                break;
            case 'quick-sort':
                this.algorithmVisualizer.quickSort([...this.currentData]);
                break;
            case 'dijkstra':
                this.algorithmVisualizer.dijkstra(this.currentData, 'A');
                break;
            case 'bfs':
                this.algorithmVisualizer.bfs(this.currentData, 'A');
                break;
            case 'dfs':
                this.algorithmVisualizer.dfs(this.currentData, 'A');
                break;
        }

        // Update button states
        this.updateButtonStates();
        
        // Show first step
        const firstStep = this.algorithmVisualizer.getCurrentStep();
        if (firstStep) {
            this.visualizer.visualize(firstStep, this.currentAlgorithm);
        }
    }

    stepForward() {
        const nextStep = this.algorithmVisualizer.nextStep();
        if (nextStep) {
            this.visualizer.visualize(nextStep, this.currentAlgorithm);
        }
        this.updateButtonStates();
    }

    stepBackward() {
        const prevStep = this.algorithmVisualizer.previousStep();
        if (prevStep) {
            this.visualizer.visualize(prevStep, this.currentAlgorithm);
        }
        this.updateButtonStates();
    }

    playAlgorithm() {
        if (this.algorithmVisualizer.steps.length === 0) {
            this.startAlgorithm();
        }

        this.isPlaying = true;
        this.updateButtonStates();

        const playStep = () => {
            if (!this.isPlaying) return;

            const nextStep = this.algorithmVisualizer.nextStep();
            if (nextStep) {
                this.visualizer.visualize(nextStep, this.currentAlgorithm);
                const delay = (11 - this.algorithmVisualizer.speed) * 100; // 100ms to 1000ms
                this.playInterval = setTimeout(playStep, delay);
            } else {
                this.pauseAlgorithm();
            }
        };

        playStep();
    }

    pauseAlgorithm() {
        this.isPlaying = false;
        if (this.playInterval) {
            clearTimeout(this.playInterval);
            this.playInterval = null;
        }
        this.updateButtonStates();
    }

    resetVisualization() {
        this.pauseAlgorithm();
        this.algorithmVisualizer.reset();
        this.visualizer.clear();
        this.updateButtonStates();
        
        // Clear step info
        document.getElementById('step-info').innerHTML = '<h4>Current Step</h4><p>No algorithm running</p>';
    }

    updateButtonStates() {
        const startBtn = document.getElementById('start-btn');
        const stepBtn = document.getElementById('step-btn');
        const playBtn = document.getElementById('play-btn');
        const pauseBtn = document.getElementById('pause-btn');
        const resetBtn = document.getElementById('reset-btn');

        const hasSteps = this.algorithmVisualizer.steps.length > 0;
        const isComplete = this.algorithmVisualizer.isComplete();
        const isAtStart = this.algorithmVisualizer.isAtStart();

        // Start button
        startBtn.disabled = false;

        // Step button
        stepBtn.disabled = !hasSteps || isComplete;

        // Play button
        playBtn.disabled = !hasSteps || isComplete || this.isPlaying;

        // Pause button
        pauseBtn.disabled = !this.isPlaying;

        // Reset button
        resetBtn.disabled = false;
    }

    // Initialize the app
    init() {
        // Set initial data
        this.currentData = this.visualizer.generateSampleData(this.currentAlgorithm);
        document.getElementById('data-input').value = this.currentData.join(', ');
        
        // Update initial button states
        this.updateButtonStates();
        
        console.log('Algorithm Visualizer initialized');
    }
}

// Initialize the application when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const app = new AlgoVisApp();
    app.init();
    
    // Make app globally accessible for debugging
    window.algoVisApp = app;
});
