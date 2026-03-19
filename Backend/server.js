import 'dotenv/config.js';
import app from './src/app.js';
import connectDB from './src/config/dbConnect.js';
import http from "http"
import { initSocket } from './src/sockets/server.socket.js';

const PORT = process.env.PORT || 3000;

const httpServer = http.createServer(app)
initSocket(httpServer)


connectDB().then(()=>{
    httpServer.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

}).catch((err)=>{
    console.log(err)
})

