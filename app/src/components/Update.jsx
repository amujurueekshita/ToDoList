import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
function Update() {
    const nav=useNavigate()
    const [npsw,setnpsw] =useState("");
    const [form,setform] =useState({
        email:"",
        password:""
    })
    const change = (e) =>{
        setform({...form,[e.target.name]:e.target.value})
    }
    const submit = async (e) =>{
        e.preventDefault()
        const result= await axios.put(`http://localhost:8081/api/crud/update/${npsw}`,form)
        console.log(result)
        console.log(result.data)
        alert(result.data)
        nav('/admin')
    }
    return (
        <>
            <h1>Welcome to update page</h1>
            <form onClick={submit}>
                <p>email:{form.email}</p>
                <p>password:{form.password}</p>
                <input onChange={change}placeholder="enter email" type="email" name="email"/><br/>            
                <input onChange={change}placeholder="enter password" type="password" name="password"/><br/>
                <input onChange={(e) => {setnpsw(e.target.value)}}placeholder="enter new password" type="password" name="newpassword"/><br/>
                <button type="submit">update</button>
            </form>
        </>
  )
}

export default Update