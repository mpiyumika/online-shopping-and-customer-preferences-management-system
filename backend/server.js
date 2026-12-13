const express = require('express');
const cors = require('cors');
const pool = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3001;

app.get('/', (req,res) => {
    res.send('Welcome to Glowora.lk Backend !');
});

app.get('/test-db', async(req,res) => {
    try{
        const result = await pool.query('SELECT NOW()');

        res.json({
            message: 'PostgreSQL connected successfully!',
            time: result.rows[0]
        });
    } catch(error){
        console.error('PostgreSQL Error:', error);
        res.status(500).json({
            message: 'Database connection failed.',
            error: error.message
        });
    }
});

app.listen(PORT , () => {
    console.log(`Server is running on port ${PORT}`);
});

