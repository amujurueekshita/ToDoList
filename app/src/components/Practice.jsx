import { useEffect, useState } from 'react'

function Practice() {
    const [inc,setinc] =useState(0)
    const [dec,setdec] =useState(0)
    useEffect( () =>{
        console.log("inc:",inc)
        console.log("dec:",dec)
    },[inc]
    // Here the useEffect is used in a situation where, as we know, when we use useState, 
    // for any change the re-rendering will be done from start to end of the component.
    // Situation-1: when a part of code wants to execute only once at the time of running, 
    // and later no need for execution, then dependency array is [].
    // Situation-2: when a part of code wants to execute only in some cases, 
    // then the dependencies are given in the array (e.g. [inc]).
    // In this case, useEffect will run only when 'inc' changes.
    )
    return (
        <>
        <h1>Welcome to practice</h1>
        <p>inc:{inc}</p>
        <p>dec:{dec}</p>
        <button onClick={() =>{setinc(inc+1)}}>increment</button>
        <button onClick={() =>{setdec(dec-1)}}>decrement</button>
        </>    
    )
}

export default Practice