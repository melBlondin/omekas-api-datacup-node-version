const express = require('express');
const port = process.env.PORT || 3000;

const app = express();

const templates = require('./src/routes/templates.routes');
app.use('/api', templates);

app.listen(port, () => {
    console.log(`serveur running at http://localhost:${port}`);
});
