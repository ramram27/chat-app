const socket = io();

const chatbox = document.getElementById('chat-box')
const inputmessage = document.getElementById('inputmessage')
const chatbtn = document.getElementById('chatbtn')

chatbtn.onclick = () => {
    const message = inputmessage.value.trim();
    if (message !== '') {
        socket.emit("chatMessage", message)
        inputmessage.value = "";
    }
}

socket.on("chatMessage", (msg) => {

    const tempdiv = document.createElement('div')
    tempdiv.textContent = msg;
    chatbox.appendChild(tempdiv)
})

inputmessage.addEventListener('keydown', (e) => {
    if (e.key === "Enter") {
        chatbtn.click()
    }
})