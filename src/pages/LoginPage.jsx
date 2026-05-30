import { useState } from 'react'

function LoginPage() {

    const [text, setText] = useState({
        username: "",
        password: ""
    });

    function setTextValue(event) {
        const {name, value} = event.target;
        setText(prevText => ({...prevText, [name]:value}))
        console.log(text);
    }



    const handleSubmit = async(event) => {
        event.preventDefault();

        const formData = new URLSearchParams();
        formData.append("username", text.username);
        formData.append("password", text.password);

        try {
        const API_URL = import.meta.env.VITE_API_URL;
        console.log("API URL:", API_URL);
        const res = await fetch (`${import.meta.env.VITE_API_URL}/auth/token`,{
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: formData
        })
        if (res.ok) {
            const access_token = await res.json();
            console.log(access_token);
            localStorage.setItem("token", access_token.access_token);
            window.location.href = "/";
        } else {
            const error = await res.json();
            throw new Error(error.detail);
        }
        } catch (error) {
            console.error("Login failed:", error);
        }
    }

    return(
        <div className="min-h-screen bg-gray-100 flex flex-col justify-center py-dd12 sm:px-6 lg:px-8">
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                Login</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <label className="block text-sm font-medium text-gray-700">
                Name:</label>
                <div className="mt-1">
                <input onChange={setTextValue} name="username" type="text" id="email" placeholder="Enter your username" className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"/>
                </div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                    Password:</label>
                <div className="mt-1">
                <input onChange={setTextValue} name="password" type="password" id="password" placeholder="Enter your password" className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"/>
                </div>
                <button type="submit" className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                    Login
                </button>
                <a href ="/register" className="font-medium text-blue-600 hover:text-blue-500">
                Register here</a>
            </form>
        </div>
    )

}

export default LoginPage;