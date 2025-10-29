//G20
const express = require('express')
const http = require('http');
const path = require('path');
const { Server } = require('socket.io')
const app = express()
const port = 8000

const server = http.createServer(app)
const io = new Server(server)

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"))
app.use(express.static(path.join(__dirname, "public")))

app.get('/', (req, res) => {
    res.render("index")
})

io.on("connection", (socket) => {
    console.log("new user connected", socket.id)
    socket.on("chatMessage", (msg) => {
        io.emit("chatMessage", msg)
    })

    socket.on("disconnect", () => {
        console.log("user disconnected", socket.id)
    })
})


server.listen(port, () => {
    console.log("server is runing", port)
})


