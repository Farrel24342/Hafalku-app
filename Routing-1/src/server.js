const express = require('express');
const app = express();
const PORT = 3006
const router = require('./router/routes.js');

app.use(express.json());

app.use('/', router);

app.listen(PORT, ()  => {
    console.log(`Server berjalan pada http://localhost:${PORT}`);
})