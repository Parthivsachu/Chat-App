const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

function getRandomColor() {
    const colors = ['#ff7675', '#74b9ff', '#55efc4', '#ffeaa7', '#a29bfe', '#fd79a8', '#00cec9', '#fab1a0'];
    return colors[Math.floor(Math.random() * colors.length)];
}

io.on('connection', (socket) => {
    console.log('A user connected');

    socket.on('set username', (username) => {
        socket.username = username;
        socket.color = getRandomColor();
        console.log(`User joined: ${username} (${socket.color})`);
    });

    socket.on('chat message', (msg) => {
        io.emit('chat message', {
            user: socket.username || 'Anonymous',
            text: msg,
            color: socket.color || '#dfe6e9'
        });
    });

    socket.on('disconnect', () => {
        console.log('A user disconnected');
    });
});

server.listen(process.env.PORT || 3000, () => {
    console.log('Server running...');
});
