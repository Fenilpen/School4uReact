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

  function inputHandler (e) {
    setData({...data})
    const {name,value} = e.target.name
  }
  
  function clearHandler(e){
    setData({
      name:"",
      email:""
    })
  }
  
  return (
    <>
    <input type="text" name="name" value={data.name} placeholder='Enter Name' onChange={inputHandler}/>
    <br /> <br />
    <input type="text" name="email" placeholder='Enter Email' onChange={inputHandler} />

    <br /><br />
    <button onClick={clearHandler} >Clear</button>
    <p>{data.name}</p>
    <p>{data.email}</p>
    </>
  )
}

export default App

//Multiple input fields
// when handling multiple inputs,use one state object.
// dynamic key [name];value
// spred operator...prev to keep previous data intact
