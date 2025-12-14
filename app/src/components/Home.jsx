import { Link } from "react-router-dom"

function Home() {
  return (
    <>
    <h1>Welcome to home land</h1>
    <Link to='/reg'>click here to register</Link><br/>
    <Link to='/log'>click here to login</Link><br/>
    </>
  )
}

export default Home