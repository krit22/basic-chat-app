import { useEffect, useRef, useState } from "react"


export function Room() {

    const nameRef = useRef()
    const roomIdRef = useRef()
    const [socket, setSocket] = useState()

    useEffect(() => {
        const ws = new WebSocket("ws://localhost:8080");


        ws.onopen = () => {
            console.log("Connected to the websocket")
            setSocket(ws)
        }

    }, []);

    function joinRoom() {
        const name = nameRef.current.value
        const roomId = roomIdRef.current.value

        const sendJson = {
            "type": "join",
            "payload": {
                "name": name,
                "roomId": roomId
            }
        }

        socket.send(JSON.stringify(sendJson))
        console.log("Sent the data")
    }

    return (
        <>
            <div className="w-screen h-screen bg-black text-white align-middle">
                <div className="text-center text-5xl italic  w-screen pt-10">Join a room</div>
                <div className="place-self-center w-140 h-80 border-4 rounded-3xl mt-20 flex items-center justify-center flex-col gap-8">
                    <input
                        type="text"
                        placeholder="name"
                        name="name"
                        className="border px-4 py-2 rounded"
                        ref={nameRef}
                    />
                    <input
                        type="text"
                        placeholder="room id"
                        name="room id"
                        className="border px-4 py-2 rounded"
                        ref={roomIdRef}
                    />
                    <button
                        onClick={joinRoom}
                        className="border px-15 py-3"
                    >Join</button>
                </div>
            </div>
        </>
    )
}