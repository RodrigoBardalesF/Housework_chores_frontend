import { useNavigate } from 'react-router-dom'

function Navbar() {

    const navigate = useNavigate()
    const token = localStorage.getItem("token");

    const handleLogout = (event) => {
        event.preventDefault();
        localStorage.removeItem("token");
        navigate("/login", {replace:true});
    }

    return(<>
    
    <nav className="relative bg-gray-800">
    <div className="relative flex h-16 items-center justify-between">
     <div class="flex space-x-4">
        <a href="/" className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white">Home</a>
        {!token && <a href="/login" className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white">Login</a>}
        {!token && <a href="/register" className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white">Register</a>}
        {token && <a href="#" onClick={handleLogout} className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white">Logout</a>}
    </div>
    </div>
    </nav>

    </>)
}

export default Navbar;