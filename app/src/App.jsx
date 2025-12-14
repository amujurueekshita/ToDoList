import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Register from './components/Register'
import Login from './components/Login'
import Home from './components/Home'
import Admin from './components/Admin'
import Update from './components/Update'
import Delete from './components/Delete'
import Practice from './components/Practice'
import ViewAll from './components/ViewAll'
import './components/style.css'

function App() {
  return(
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/reg' element={<Register/>}/>
          <Route path='/log' element={<Login/>}/>
          <Route path='/admin' element={<Admin/>}/>
          <Route path='/update' element={<Update/>}/>
          <Route path='/delete' element={<Delete/>}/>
          <Route path='/prac' element={<Practice/>}/>
          <Route path='/vall' element={<ViewAll/>}/>
        </Routes>
      </BrowserRouter>
      {/* <Register/>  */}
    </>
  )
}
export default App
