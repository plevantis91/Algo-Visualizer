# Algorithm Visualizer

An interactive web application that allows users to visualize and step through various algorithms with real-time visual feedback.

## Features

### Supported Algorithms

**Sorting Algorithms:**
- **Merge Sort** - Divide and conquer algorithm with O(n log n) complexity
- **Bubble Sort** - Simple comparison-based sorting with O(n²) complexity  
- **Quick Sort** - Efficient divide and conquer with O(n log n) average case

**Graph Algorithms:**
- **Dijkstra's Algorithm** - Shortest path finding in weighted graphs
- **Breadth-First Search (BFS)** - Level-order graph traversal
- **Depth-First Search (DFS)** - Deep exploration graph traversal

### Interactive Controls

- **Start** - Begin algorithm execution with current data
- **Step** - Move forward one step at a time
- **Play** - Automatically play through all steps
- **Pause** - Stop automatic playback
- **Reset** - Clear visualization and return to start

### Features

- **Real-time Visualization** - Watch algorithms execute step-by-step
- **Interactive Controls** - Play, pause, step forward/backward
- **Speed Control** - Adjust playback speed from 1x to 10x
- **Algorithm Information** - Detailed descriptions and complexity analysis
- **Keyboard Shortcuts** - Space (play/pause), Arrow keys (step), R (reset)
- **Random Data Generation** - Generate random test data for algorithms
- **Responsive Design** - Works on desktop and mobile devices

## Usage

### Getting Started

1. Open `index.html` in a web browser
2. Select an algorithm from the dropdown menu
3. Enter data or click "Generate Random" for test data
4. Click "Start" to begin visualization
5. Use controls to step through or auto-play the algorithm

### Data Input

**For Sorting Algorithms:**
- Enter comma-separated numbers (e.g., `5,2,8,1,9`)
- Use "Generate Random" for random test data

**For Graph Algorithms:**
- Sample graphs are provided automatically
- Graphs are displayed with nodes and weighted edges

### Keyboard Shortcuts

- `Space` - Play/Pause algorithm
- `→` - Step forward
- `←` - Step backward  
- `R` - Reset visualization

## Technical Details

### Architecture

- **HTML** - Semantic structure and layout
- **CSS** - Modern styling with animations and responsive design
- **JavaScript** - Modular architecture with separate classes:
  - `AlgorithmVisualizer` - Core algorithm implementations
  - `Visualizer` - Rendering and visual feedback
  - `AlgoVisApp` - Main application controller

### Algorithm Implementation

Each algorithm is implemented with step-by-step tracking:
- **State Capture** - Each operation is recorded as a step
- **Visual Feedback** - Elements are highlighted during operations
- **Progress Tracking** - Current position and operation type displayed

### Visualization Types

**Array Visualizations:**
- Color-coded elements (comparing, swapping, sorted)
- Size-based representation of values
- Smooth animations between states

**Graph Visualizations:**
- Node positioning with automatic layout
- Edge highlighting for path traversal
- State indicators (visited, current, path)

## Browser Compatibility

- Modern browsers with ES6+ support
- Chrome, Firefox, Safari, Edge
- Mobile browsers supported

## Future Enhancements

- Additional algorithms (Heap Sort, A*, etc.)
- Custom graph input interface
- Algorithm comparison mode
- Export visualizations as images
- Sound effects for step transitions
- Advanced graph layout algorithms

## Development

To extend the application:

1. **Add New Algorithms** - Implement in `algorithms.js` with step tracking
2. **Custom Visualizations** - Add rendering logic in `visualizer.js`
3. **UI Improvements** - Modify `styles.css` and `index.html`

The modular architecture makes it easy to add new features while maintaining clean separation of concerns.
