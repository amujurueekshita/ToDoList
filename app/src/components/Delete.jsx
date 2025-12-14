import { useState } from "react"
import axios from 'axios'
import {useNavigate} from 'react-router-dom'
function Login() {
    const nav=useNavigate() 
    const [form,setform]=useState({
        email:"",
        password:""
    })
    const change = (e) =>{
        setform({...form,[e.target.name]:e.target.value})
    }
    const submit= async (e) =>{
        e.preventDefault();
        const result= await axios.delete(`http://localhost:8081/api/crud/delete`,{data:form})
        console.log(result)
        console.log(result.data)
        alert(result.data)
        nav("/admin") 
    }
    return (
        <>
        <h1>Welcome to delete page</h1>
        <form onSubmit={submit}>
            <p>email:{form.email}</p>
            <p>password:{form.password}</p>
            <input onChange={change}placeholder="enter email" type="email" name="email"/><br/>            
            <input onChange={change}placeholder="enter password" type="password" name="password"/><br/>
            <button type="submit">delete</button>
        </form>
        </>
    )
}
export default Login
