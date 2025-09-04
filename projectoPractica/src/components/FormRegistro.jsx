import React, { useState } from 'react'
import { Link,useNavigate} from 'react-router-dom'
function FormRegistro() {

const [nombre,setNombre] =useState("")
const [correo,setCorreo] = useState("")
const [password,setPassword] = useState("")

const naver = useNavigate("");

const cargarDatos = () => {

  console.log(nombre,correo,password)
  /* LLAMADA AL SERVICE POST */
  naver("/Pagina")

}


  return (
    <div>


    <div>
        <label htmlFor="Nombre">Nombre</label>
        <br />
        <hr />
        <input type="text" placeholder='Digite su Nombre' id='nombre' value={nombre} onChange={(e) => setNombre(e.target.value)} />
        <br/>
        <hr />
        <label htmlFor="Correo">Correo </label>
         <br />
         <hr />
        <input type="text" placeholder='Digite su correo' id='correo' value={correo} onChange={(e)=>setCorreo(e.target.value)} />
        <br />
        <label htmlFor="password">Contraseña</label>
        <br />
        <hr />
        <input type="password" placeholder='Password' id='password' value={password} onChange={(e)=> setPassword(e.target.value)}  />
    </div>
    <br />
    <button onClick={cargarDatos}> LogIn</button>
    
    <h1>{nombre}</h1>
    <p>Ir a  <Link to = "/Pagina">Home</Link>   </p>

    </div>
  )
}

export default FormRegistro