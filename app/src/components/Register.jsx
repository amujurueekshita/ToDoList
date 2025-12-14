import  { useState } from "react"
import axios from 'axios'
function Register() {
    const [form,setform]=useState({
        username:"",
        email:"",
        password:""
    })
    const change = (e) =>{
        setform({...form,[e.target.name]:e.target.value})
    }
    const submit = async (e) =>{
        e.preventDefault();
        const result=await axios.post("http://localhost:8081/register",form)
        console.log(result)
        console.log(result.data)
        alert(result.data)
    }
    return (
        <>
        <h1>Welcome to Registration page</h1>
        <form onSubmit={submit}>
            <p>username:{form.username}</p>
            <p>email:{form.email}</p>
            <p>password:{form.password}</p>
            <input onChange={change}placeholder="create username" type="text" name="username"/><br/>
            <input onChange={change}placeholder="enter email" type="email" name="email"/><br/>
            <input onChange={change}placeholder="create password" type="password" name="password"/><br/>
            <button type="submit">register</button>
        </form>
        </>
    )
}

export default Register 
