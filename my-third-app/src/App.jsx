import React from 'react'
import Greeting from './Greeting'

export default function App() {
  let name = "Kuresu"
  let age = 21
  return (
    <div>
      <Greeting fn={name} age={age}/>
    </div>
  )
}