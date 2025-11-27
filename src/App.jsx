import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import ForInput from "./ForInput.jsx";



function App() {
  const[name,setName] = useState("")
  
  function handleSubmit(e){
    e.preventDefault();
    
  }

  return (
    <>
    <form onSubmit={handleSubmit}>
    <input
      type='text'
      placeholder='enter name'
      value={name}
      onChange={(e) =>{setName(e.target.value)}}
    />
    <button type='submit'>submit</button>
    </form>
    <ForInput data = {name}/>
    </>
  )
}

export default App;
