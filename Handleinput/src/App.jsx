import { useState,useRef } from 'react'
import './App.css'

function App() {

  const inputRef = useRef(null)
  
  function submit(){
    
  }

  return (
    <>
      <input ref={inputRef} type="text" value={State} placeholder='enter name'/>

      <br />
      <br />
      
      <button onClick={submit}>Submit</button>
      <h1>{inputRef?.current?.value}</h1>
    </>
  )
}

export default App

//value => connected to state
// onchange => uodates state
// without onChange the input becomes read-only

// what is controlled components?
// a controlled component is a form whose input field value is controlled by react's state
// working
// store input field value in state
// use onChange handler with input field
// value attribute attached with state

//uncontrolled components
// sometimes we dont bind the input -- we directly access it via ref
