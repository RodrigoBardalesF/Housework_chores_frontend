import {BrowserRouter as Router, Routes, Route} from "react-router-dom" 
import Navbar from '../layout/Navbar' 
import Header from '../layout/Header'
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import TodoApp from '../pages/HomePage'

function App() {
  return (
    <>
    <Router>
      <Header/>
      <Navbar/>
      <Routes>
        <>
          <Route path = "/" element = {<TodoApp/>}/>
          <Route path = "/login" element = {<LoginPage/>}/>
          <Route path = "/register" element = {<RegisterPage/>}/>
        </>
      </Routes>
    </Router>
    </>
  )
}

export default App
