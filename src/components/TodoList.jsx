import { useState, useEffect } from 'react'

function TodoList() {

    const [todos, setTodos] = useState([]);
    const [edit, setEdit] = useState(false);
    const [textToEdit, setTextToEdit] = useState([]);

    useEffect(() => 
    {const getTodos = async () => {
        const token = localStorage.getItem("token");
        if (token) {
            try {
                const res = await fetch (`${import.meta.env.VITE_API_URL}/`, {
                    method : "GET",
                    headers : {
                        "Authorization" : `Bearer ${token}`
                    } 
            })
                    if (res.ok) {
                    const data = await res.json();
                    setTodos(data);}
                
            } catch (error) {
                console.error("Error fetching todos:", error);
            }
        } else {
            console.error("No token found. Please log in.");
            window.location.href = "/login";
        }
    }; 
    getTodos();
    }, []);
            //console.log("Token:", localStorage.getItem("token"));
    
    const textChange = (id) => {
        const text = todos.filter(todo => todo.id === id)
        setEdit(!edit)
        setTextToEdit({
            title: text[0].title,
            description: text[0].description,
            priority: text[0].priority,
            complete: text[0].complete,
            id: text[0].id
        })
    };

        function setTextValue(event) {
        const {name, value} = event.target;
        setTextToEdit(prevText => ({...prevText, [name]:value}))
    };
    
    const submitEditedTodo = async (id, event) => {
        event.preventDefault();
        const token = localStorage.getItem("token");
        const res = await fetch (`${import.meta.env.VITE_API_URL}/todo/${id}`, {
            method: "PUT",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(textToEdit)
        })
        if (res.ok) {
            const data = await res.json();
            setEdit(!edit);
            setTodos(prevTodos => prevTodos.map(todo => todo.id === data.id ? data : todo))
        }
    }

    const eraseTodo = async (id) => {
        try {
            const res = await fetch (`${import.meta.env.VITE_API_URL}/todo/delete/${id}`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        });
        if (res.ok) {
            setTodos(prevTodos => prevTodos.filter(todo => todo.id != id))}
            setEdit(false);
        } catch (error) {
            console.error("Error at deleting todo:", error)
        }
    }

    return(
        <div className="flex flex-col h-full">
            <h2 className="mt-6 text-center text-3xl font-bold text-gray-900"
            >Tasks
            </h2>
            <div className="max-w-6xl mx-auto bg-indigo-600 shadow-lg rounded-lg">
            <div className="px-6 py-5">
            <div className="flex items-start">
            <ul className="mt-8 space-y-4">
                {todos.map(todo => (
                    <li key={todo.id} className="bg-indigo-500 rounded-lg p-4">
                         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                            <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-50">
                            {todo.title} - Priority: {todo.priority} 
                        </h3>
                             <div className="max-w-md text-indigo-100">
                        <p className="text-indigo-100 mt-1">{todo.description} <input type="checkbox" className="flex gap-2"/> <button onClick={() => eraseTodo(todo.id)} className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition">Erase</button><button onClick= {() => textChange(todo.id)} className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition">Edit</button></p> 
                        </div>
                        </div>
                        </div>
                    </li>
                ))}
            </ul>
               </div>
                </div>
                </div>
            <ul>
                {edit && 
                <div className="min-h-screen bg-gray-100 flex flex-col justify-center py-dd12 sm:px-6 lg:px-8">
                    <form onSubmit = {(event) => submitEditedTodo(textToEdit.id, event)} className="space-y-6">
                        <h4 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                            Edit task</h4>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                            Title:</label>
                        <input type="text" onChange={setTextValue} placeholder= {textToEdit.title} name="title" className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"></input>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                            Description:</label>
                        <input type="text" onChange={setTextValue} placeholder= {textToEdit.description} name="description" className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"></input>
                        <label htmlFor="priority" className="block text-sm font-medium text-gray-700">
                            Priority:</label>
                        <input type="text" onChange={setTextValue} placeholder= {textToEdit.priority} name="priority" className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"></input>
                        <button type="submit" className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                            Submit</button>
                         <button onClick= {() => setEdit(!edit)} className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition">
                            Cancel</button>

                    </form>
                    </div>}
            </ul>
        </div>
    )
}

export default TodoList