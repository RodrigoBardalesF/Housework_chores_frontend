import { useState, useEffect } from 'react'

 

function AddNewTodo () {

    const token = localStorage.getItem("token");
    const [user, setUser] = useState(null);

    const [newTask, setNewTask] = useState({
        title: "",
        description: "",
        priority: "",
        complete: false,
        owner_id: user,
    });

    const setText = (event) => {
        setUser(token.id)
        const {name, value} = event.target;
        setNewTask(prevText => ({...prevText, [name]:value}))
    }


    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!token) {
            window.location.href = "/login";
        }
        try {
            const res = await fetch (`${import.meta.env.VITE_API_URL}/todo`, {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newTask)
            })
            if (res.ok) {
                const data = await res.json();   
                
            } else {
                alert("Error adding task, try again")
            }
        } catch (error) {
            console.error("Error adding new task:", error)
        }
    }

 return (
    <div  className="flex flex-col h-full">
<div className="min-h-screen bg-gray-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <form onSubmit={handleSubmit}>
        <h3 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Add new task</h3>
        <label htmlFor="title"  className="block text-sm font-medium text-gray-700">
            Title:</label>
        <input onChange={setText} type="text" id="title" name="title" placeholder="Enter task title" className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"/>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700" >
            Description:</label>
        <textarea onChange={setText} id="description" name="description" placeholder="Enter task description" className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"></textarea>
        <label htmlFor="priority" className="block text-sm font-medium text-gray-700">
            Priority:</label>
        <input onChange={setText} type="text" id="priority" name="priority" placeholder="Enter a number 1-5 for priority" className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"/>
        <button type="submit" className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
            Add Task</button>
        </form>
    </div>
    </div>
 )
}

export default AddNewTodo;