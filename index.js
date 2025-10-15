const express = require('express');
const fs = require('fs');
const path = require('path');
const server = express();
const PORT = process.env.PORT || 3000;

server.use(express.static('public'));

function updateHitCounter() {
    const filePath = 'hits.txt';
    let hits = 0;
    if (fs.existsSync(filePath)) {
        const data = fs.readFileSync(filePath, 'utf8');
        hits = parseInt(data);
    }

    hits++;
    fs.writeFileSync(filePath, hits.toString());
    return hits;
}

function getWordOfTheDay() {
    const data = fs.readFileSync('allwords.txt', 'utf8');
    const lines = data.split('\n');
    const randomLine = lines[Math.floor(Math.random() * lines.length)];
    const [word, part, definition] = randomLine.split('\t');

    return { word: word, part: part, definition: definition };
}

server.get('/hits', (req, res) => {
    const hits = updateHitCounter();
    res.json({ hitCount: hits });
});

server.get('/wordRequest', (req, res) => {
    const wordData = getWordOfTheDay();
    res.json(wordData);
});

server.get('/hello', function (req, res) {
  res.send('Hello World!');
});

server.listen(PORT, function () {
  console.log(`Server is running on http://localhost:${PORT}`);
});