import { useState } from 'react'

function RegisterPage() {

    const [registerData, setRegisterData] = useState({
        name: "",
        lastname: "",
        email: "",
        password: "",
        phone_number: "",
        role : "user"
    });

    const inputData = (event) => {
        const {name, value} = event.target;
        setRegisterData(prevData => ({...prevData, [name]:value}))
        console.log(registerData);
    }

    const handleSubmit = async(event) => {
        event.preventDefault();
        const API_URL = import.meta.env.VITE_API_URL;
        console.log("API URL:", API_URL);
        try {
            const res = await fetch (`${import.meta.env.VITE_API_URL}/auth/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(registerData)
        });
        if (res.ok) {
             window.location.href = "/login";
        } else {
            const error = await res.json();
            throw new Error(error.detail);
        }
        } catch (error) {
            console.error("Registration failed:", error);
        }
    }

    return(
        <>
        <div className="min-h-screen bg-gray-100 flex flex-col justify-center py-dd12 sm:px-6 lg:px-8">
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900"
            >Register</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <label className="block text-sm font-medium text-gray-700">Name:</label>
                <input onChange={inputData} name="name" id="name" placeholder="Enter your name" className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"/>
                <label className="block text-sm font-medium text-gray-700">Last Name:</label>
                <input onChange={inputData} name="lastname" id="lastname" placeholder="Enter your last name" className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"/>
                <label className="block text-sm font-medium text-gray-700">Email:</label>
                <input onChange={inputData} name="email" type="email" id="email" placeholder="Enter your email" className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"/>
                <label className="block text-sm font-medium text-gray-700">Password:</label>
                <input onChange={inputData} name="password" type="password" id="password" placeholder="Enter your password" className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"/>
                <label className="block text-sm font-medium text-gray-700">Phone number:</label>
                <input onChange={inputData} name="phone_number" type="tel" id="phone" placeholder="Enter your phone number" className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"/>
                <button type="submit" className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                    Register</button>
                <a href ="/login" className="font-medium text-blue-600 hover:text-blue-500">Login here</a>
            </form>
            </div>
        </>
    )
}

export default RegisterPage;