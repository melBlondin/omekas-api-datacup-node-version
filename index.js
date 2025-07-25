const express = require('express');
const cors = require('cors');
const port = process.env.PORT || 3000;

const app = express();

// Enable CORS for all routes
// app.use(cors());
// app.use(express.json());

// // To allow specific origins
// app.use(
//     cors({
//         origin: '*',
//         methods: ['GET', 'POST', 'PUT', 'DELETE'],
//         allowedHeaders: ['Authorization', 'Content-Type'],
//         credentials: true,
//     })
// );

// app.get('/', (req, res) => {
//     res.status(200).json({
//         route1: '/templates',
//         route2: '/templates/:id',
//     });
// });

const templates = require('./src/routes/templates.routes');
app.use('/api', templates);

app.listen(port, () => {
    console.log(`serveur running at http://localhost:${port}`);
});
