
import http from 'http';
import fs from 'fs/promises';
import path from 'path';
import url from 'url';
const PORT = process.env.PORT

const __filename = url.fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const server = http.createServer(async (req, res) => {
    try {
        if (req.method === 'GET')
        {
            let filePath;
            if (req.url === '/')
            {
                filePath = path.join(__dirname, 'public', 'index.html')
            } else if (req.url === '/about') {
                filePath = path.join(__dirname, 'public', 'about.html')
            } else if (req.url === '/contact') {
                filePath = path.join(__dirname, 'public', 'contact-me.html')
            } else {
                filePath = path.join(__dirname, 'public', '404.html')
            }

            const data = await fs.readFile(filePath);
            res.setHeader('Content-Type', 'text/html')
            res.write(data);
            res.end()
        } else {
            console.log(`Incorrect Method: ${req.method}`)
            throw new Error('Method not allowed')
        }
    } catch (error) {
        res.writeHead(500, { 'Content-Type': 'text/plain' })
        res.end(`${error}`)
    }

    console.log(req.url);
    console.log(req.method);
});

server.listen(PORT, () => {console.log(`Server running on port ${PORT}`)})