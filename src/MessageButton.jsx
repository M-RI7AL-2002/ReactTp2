import { useState } from "react"


export default function MessageButton() {
    const [message,setMessage]=useState("Hey clique sur le button");
    function changerMessage() {
        setMessage("Vous avez Cliqué sur le button")
    }
  return (
    <div>
        <p>{message}</p>
        <button onClick={changerMessage}>Cliquer</button>

    </div>
  )
}
