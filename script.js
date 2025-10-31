// API Base URL - change this to your server URL
const API_URL = 'http://localhost:3000/api';

// Load data when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadCardData();
    loadTableData();
    setupButtons();
});

// Fetch card data from API
async function loadCardData() {
    try {
        const response = await fetch(`${API_URL}/cards`);
        if (!response.ok) throw new Error('Failed to fetch card data');
        
        const data = await response.json();
        
        // Update Card 1
        if (data.card1) {
            document.querySelector('.right1 p').innerHTML = data.card1.text;
            if (data.card1.image) {
                document.querySelector('.image1 img').src = data.card1.image;
            }
        }
        
        // Update Card 2
        if (data.card2) {
            document.querySelector('.right2 p').innerHTML = data.card2.text;
            if (data.card2.image) {
                document.querySelector('.image2 img').src = data.card2.image;
            }
        }
        
        console.log('Card data loaded successfully');
    } catch (error) {
        console.error('Error loading card data:', error);
    }
}

// Fetch table data from API
async function loadTableData() {
    try {
        const response = await fetch(`${API_URL}/table-data`);
        if (!response.ok) throw new Error('Failed to fetch table data');
        
        const data = await response.json();
        
        // Get table body
        const tbody = document.querySelector('tbody');
        
        // Clear existing rows (except if you want to keep placeholder data)
        tbody.innerHTML = '';
        
        // Populate table with API data
        data.forEach((item, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${item.name}</td>
                <td>${item.description}</td>
            `;
            tbody.appendChild(row);
        });
        
        console.log('Table data loaded successfully');
    } catch (error) {
        console.error('Error loading table data:', error);
        // Keep placeholder data if API fails
    }
}

// Setup button click handlers
function setupButtons() {
    // Button 1 handler
    const button1 = document.querySelector('.left1 button');
    button1.addEventListener('click', async () => {
        console.log('Button 1 clicked');
        await handleButtonClick(1);
    });
    
    // Button 2 handler
    const button2 = document.querySelector('.left2 button');
    button2.addEventListener('click', async () => {
        console.log('Button 2 clicked');
        await handleButtonClick(2);
    });
}

// Handle button clicks and send data to API
async function handleButtonClick(buttonNumber) {
    try {
        const response = await fetch(`${API_URL}/button-click`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ 
                button: buttonNumber,
                timestamp: new Date().toISOString()
            })
        });
        
        if (!response.ok) throw new Error('Button click failed');
        
        const result = await response.json();
        console.log('Button click response:', result);
        
        // Show alert or update UI based on response
        alert(result.message || `Button ${buttonNumber} action completed!`);
        
        // Optionally reload data
        if (result.reload) {
            loadTableData();
        }
    } catch (error) {
        console.error('Error handling button click:', error);
        alert('An error occurred. Please try again.');
    }
}

// Example: Add new row to table via API
async function addTableRow(name, description) {
    try {
        const response = await fetch(`${API_URL}/table-data`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, description })
        });
        
        if (!response.ok) throw new Error('Failed to add row');
        
        const result = await response.json();
        console.log('Row added:', result);
        
        // Reload table data
        await loadTableData();
    } catch (error) {
        console.error('Error adding row:', error);
    }
}