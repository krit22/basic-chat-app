import { WebSocket } from 'ws';
import { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 8080 });
console.log("Strated the server on port 8080")


interface User {
    socket: WebSocket,
    name: string,
    roomId: string
}

const userData: User[] = []


let count = 0;
wss.on('connection', (socket) => {
    console.log("added user #" + ++count);


    socket.on("message", (message) => {
        //socket.send(message.toString())

        const messageObj = JSON.parse(message.toString());


        if (messageObj.type == "join") {
            const { name, roomId } = messageObj.payload
            userData.push({
                socket: socket,
                name: name,
                roomId: roomId
            });
            console.log("Added the user successfully to room " + roomId)
        }


        if (messageObj.type == "message") {
            console.log("received a message")
            const { message, name, roomId } = messageObj.payload


            const messageObj2 = {
                type: "message",
                payload: {
                    message: message,
                    name: name,
                    roomId: roomId
                }
            }


            userData.forEach((user) => {
                console.log(user.roomId)
                console.log(roomId)
                if (user.roomId == roomId) {
                    user.socket.send(JSON.stringify(messageObj2))
                    console.log("message sent...")
                }
            })

        }
    })


    socket.on('close', () => {
        console.log("User disconnected")

        userData.filter((x) => {
            if (x.socket != socket) {
                return x
            }
        })

        console.log("removed user from userlist")

    })

})