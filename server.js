const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Middleware
app.use(cors()); // Enable CORS for front-end
app.use(express.json()); // Parse JSON bodies

// In-memory database (replace with real database later)
let tableData = [
    { id: 1, name: 'Product A', description: 'High quality product with excellent features' },
    { id: 2, name: 'Product B', description: 'Affordable solution for everyday needs' },
    { id: 3, name: 'Product C', description: 'Premium option with advanced capabilities' }
];

let cardData = {
    card1: {
        text: 'This is <strong>dynamic content</strong> from the API for Card 1. The data is fetched when the page loads.',
        image: 'first.jpg'
    },
    card2: {
        text: 'Card 2 shows <strong>real-time data</strong> from the server. Click the button to interact with the API.',
        image: 'second.webp'
    }
};

// ===== API ENDPOINTS =====

// GET: Fetch card data
app.get('/api/cards', (req, res) => {
    console.log('📥 GET /api/cards - Fetching card data');
    res.json(cardData);
});

// GET: Fetch table data
app.get('/api/table-data', (req, res) => {
    console.log('📥 GET /api/table-data - Fetching table data');
    res.json(tableData);
});

// POST: Handle button clicks
app.post('/api/button-click', (req, res) => {
    const { button, timestamp } = req.body;
    console.log(`🔘 POST /api/button-click - Button ${button} clicked at ${timestamp}`);
    
    // Perform some action based on button
    let message = '';
    let reload = false;
    
    if (button === 1) {
        message = 'Button 1 action executed successfully!';
        // Example: Add a new row to table
        const newRow = {
            id: tableData.length + 1,
            name: `New Item ${tableData.length + 1}`,
            description: `Added via Button 1 at ${new Date().toLocaleTimeString()}`
        };
        tableData.push(newRow);
        reload = true;
    } else if (button === 2) {
        message = 'Button 2 action completed!';
        // Example: Update card data
        cardData.card2.text = `Updated at ${new Date().toLocaleTimeString()} - <strong>Button 2 was clicked!</strong>`;
    }
    
    res.json({ 
        success: true, 
        message,
        reload,
        timestamp: new Date().toISOString()
    });
});

// POST: Add new row to table
app.post('/api/table-data', (req, res) => {
    const { name, description } = req.body;
    console.log('➕ POST /api/table-data - Adding new row');
    
    if (!name || !description) {
        return res.status(400).json({ 
            success: false, 
            error: 'Name and description are required' 
        });
    }
    
    const newRow = {
        id: tableData.length + 1,
        name,
        description
    };
    
    tableData.push(newRow);
    
    res.json({ 
        success: true, 
        data: newRow,
        message: 'Row added successfully'
    });
});

// PUT: Update table row
app.put('/api/table-data/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, description } = req.body;
    console.log(`✏️ PUT /api/table-data/${id} - Updating row`);
    
    const rowIndex = tableData.findIndex(row => row.id === id);
    
    if (rowIndex === -1) {
        return res.status(404).json({ 
            success: false, 
            error: 'Row not found' 
        });
    }
    
    if (name) tableData[rowIndex].name = name;
    if (description) tableData[rowIndex].description = description;
    
    res.json({ 
        success: true, 
        data: tableData[rowIndex],
        message: 'Row updated successfully'
    });
});

// DELETE: Remove table row
app.delete('/api/table-data/:id', (req, res) => {
    const id = parseInt(req.params.id);
    console.log(`🗑️ DELETE /api/table-data/${id} - Deleting row`);
    
    const rowIndex = tableData.findIndex(row => row.id === id);
    
    if (rowIndex === -1) {
        return res.status(404).json({ 
            success: false, 
            error: 'Row not found' 
        });
    }
    
    const deletedRow = tableData.splice(rowIndex, 1)[0];
    
    res.json({ 
        success: true, 
        data: deletedRow,
        message: 'Row deleted successfully'
    });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        message: 'Server is running'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`
🚀 Server is running!
📍 URL: http://localhost:${PORT}
🔗 API Base: http://localhost:${PORT}/api
    
Available endpoints:
  GET    /api/health
  GET    /api/cards
  GET    /api/table-data
  POST   /api/button-click
  POST   /api/table-data
  PUT    /api/table-data/:id
  DELETE /api/table-data/:id
    `);
});