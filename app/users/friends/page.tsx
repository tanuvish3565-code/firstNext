"use client"

import { useState } from "react"

async function MakePostRequest(){
    const res = await fetch(`/api/hello`,{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({name: "Pedro"})
    })

    const data = await res.json()
    return {data}
}

export default function Friends(){
    const [message, setMessage] = useState("")
    const onClick = async () => {
    const {data} = await MakePostRequest()
    setMessage(data.message)
    }

    return <h1>Heyy Friends, {message} <button onClick={onClick}>Click here</button></h1>
}