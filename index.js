

const express = require('express'); 
const app = express();
const path = require('path');  // used to send files from backend // abhi tk hmm sirf json bhaj rahe the, but ab hme html file bhjni hai to uske liye ye module chahiye

const http = require('http');
const server = http.createServer(app); 

const { Server } = require("socket.io");
const io = new Server(server);  


app.get('/',(req,res)=>{   // abb koi iss '/' path pe jaega then backend will serve index.html  // our backend is listening at localhost:3000
    res.sendFile(path.join(__dirname,'index.html'));
})

// sirf 'connection', 'disconnect', 'connect' ye hi likhne hai
// baki message wagaira apne hisab se likh sakte hai


io.on("connection",(socket)=>{ // connection and connect dono reserved words hai // in frontend we use 'connect' and in backend we use 'connection'

    socket.on("message",(data)=>{ 
        // io.emit("new-message",data); // broadcast to everyone(including me)
        socket.broadcast.emit("new-message",data); // broadcast to everyone(excluding me)
    })


    // How to create room(private group)??
    // whoever have the room id can join the room
    // we ourself can create the room id
    socket.on('join-room',(room)=>{
        socket.join(room); // create the room having id as received ID
    })

    socket.on("group-Message",({room,msg})=>{ 
        // io.to(room).emit("new-group-message",msg); // emit to everyone in the room(including me)
        socket.to(room).emit("new-group-message",msg); // emit to everyone in the room(excluding me)
    })


    socket.on("disconnect",()=>{
       console.log("DisConnected from webSocket");
    })
})



server.listen(3000,()=>{
    console.log("Listening")
})
