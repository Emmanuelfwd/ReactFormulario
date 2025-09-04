import React from 'react'
import "../style/buttono.css"
import { Link,useNavigate} from 'react-router-dom'







function Buttono() {
  const navegar = useNavigate("");
  const logOut = () =>{
  navegar ("/Registro")
  }

  return (
    <div>
        <button onClick={logOut}>LogOut</button>
    </div>
  )
}

export default Buttono