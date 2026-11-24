import express from 'express';
import path from 'node:path';

const app = express();
const publicPath = path.join(import.meta.dirname, 'public');
app.use(express.static(publicPath));

app.get('/', (req, res) => {
    res.send('Hello World!');
});

const port = 3000;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});