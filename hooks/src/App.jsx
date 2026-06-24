import React, { useState, useEffect } from 'react'
import Greeting from './Greeting';

export default function App() {
    const [name, setName] = useState("Gamana");
    const [color, setColor] = useState("Red");
    const [count, setCount] = useState(600);


    useEffect(() => {
        setTimeout(() => {
            setCount((count) => count-1);
        }, 1000)
    })

  return (
    <div>
        <Greeting name={name} />
        <button onClick={() => setName("Chandu")}>Click for change</button>
        <h3>favourite color is {color}</h3>
        <button onClick={() => setColor("Black")}>Reveal Color</button>
        <h3>The count is {count}.</h3>
    </div>
  )
}