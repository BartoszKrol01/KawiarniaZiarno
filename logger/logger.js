import {appendFile, mkdir} from 'node:fs/promises';
import path from 'node:path';

const LOG_DIR = path.join(import.meta.dirname, '..', 'logs');
const LOG_FILE = path.join(LOG_DIR, 'requests.log');

let requestCounter = 0;

export function middlewareLogger(req, res, next) {
    const requestId = ++requestCounter;
    const request = `#${requestId} ${req.method} ${req.originalUrl}`;

    write(`-> ${request}${formatBody(req.body)}`);

    res.on('finish', () => {
        const redirect = res.get('Location') ? ` redirect -> ${res.get('Location')}` : '';
        write(`<- ${request} | ${res.statusCode} ${res.statusMessage} | ${redirect}`);
    });

    next();
}

function formatBody(body) {
    if (!body || Object.keys(body).length === 0)
        return '';
    return ` | body: ${JSON.stringify(body)}`;
}

function write(message) {
    const line = `${new Date().toISOString()} ${message}`;
    console.log(line);
    saveToFile(line);
}

async function saveToFile(line) {
    try {
        await mkdir(LOG_DIR, {recursive: true});
        await appendFile(LOG_FILE, line + '\n', 'utf8');
    } catch (error) {
        console.error(`Nie udało się zapisać logu: ${error.message}`);
    }
}
