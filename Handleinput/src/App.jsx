import React from 'react'
import './App.css'

const App = () => {
  // const [name,setName] = useState("")
  // const [email,setEmail] = useState("")

  // const nameHandler = (e) => {
  //   setName(e.target.value)
  // }

  // const emailHandler = (e) => {
  //   setEmail(e.target.value)
  // }

  // const clearHandler = () => {
  //   setName("")
  //   setEmail("")
  // }

  const [data,setData] = useState({
    name:"",
    email:"",
  })

  function nameHandler(e){
    setData({...data, name:e.target.value})
  }
  
  return (
    <>
    <input type="text" value={name} placeholder='Enter Name' onChange={()=>{
      
    }} />
    <br /> <br />
    <input type="text" value={email} placeholder='Enter Email' onChange={emailHandler} />

    <br /><br />
    <button onClick={clearHandler} >Clear</button>
    <p>{name}</p>
    <p>{email}</p>
    </>
  )
}

export default App

//Multiple input fields
// when handling multiple inputs,use one state object.
// dynamic key [name];value
// spred operator...prev to keep previous data intact
