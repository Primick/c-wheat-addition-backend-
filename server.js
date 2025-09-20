import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: '*' } });

// Example route
app.get('/', (req,res)=> res.send('Chess C-Wheat Backend Running'));

// Socket.io setup
io.on('connection', (socket)=>{
  console.log('New client connected:', socket.id);
});

httpServer.listen(5000, ()=> console.log('Backend running on port 5000'));
