import  { useEffect, useState } from 'react'
import axios from 'axios'
function ViewAll() {
    const [data,setdata]=useState([])
    useEffect(  () =>{
        const fetchData = async() => {
            const result=  await axios.get("http://localhost:8081/api/crud/vall");
            console.log(result)
            console.log(result.data)
            console.log(result.data[0])
            setdata(result.data)
        }
        fetchData();
    },[])
    return (
        <>
            <h1>Welcome to view All data</h1>
            <table border="2">
                <tr>
                    <th>username</th>
                    <th>email</th>
                    <th>password</th>
                </tr>
                <tbody>
                    {
                        data.map((d, index) => (
                            <tr key={index}>
                                <td>{d.username}</td>
                                <td>{d.email}</td>
                                <td>{d.password}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </>
    )
}

export default ViewAll