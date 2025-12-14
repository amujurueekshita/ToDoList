import { Link } from "react-router-dom"

function Admin() {
  return (
    <>
    <h1>Welcome to admin page</h1>
    <Link to='/update'>click here to update password</Link><br/>
    <Link to='/delete'>click here to delete</Link><br/>
    <Link to='/vall'>click here to view users data</Link>
    </>
  )
}

export default Admin