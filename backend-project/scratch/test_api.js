const axios = require('axios');

async function test() {
    try {
        console.log('Testing GET /api/records...');
        const res = await axios.get('http://localhost:5000/api/records');
        console.log('Success:', res.status, res.data);
    } catch (err) {
        console.log('Error Status:', err.response?.status);
        console.log('Error Data:', JSON.stringify(err.response?.data, null, 2));
        if (!err.response) {
            console.log('No response from server. Check if backend is running.');
        }
    }
}

test();
