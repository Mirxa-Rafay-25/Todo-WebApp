import { useState, useEffect } from "react"
import { Check, Trash2, Edit3, X } from "lucide-react"

function App() {
  const [todos, setTodos] = useState([])
  const [inputValue, setInputValue] = useState("")
  const [editingId, setEditingId] = useState(null)
  const [editValue, setEditValue] = useState("")
  const [isLoaded, setIsLoaded] = useState(false)

  // Load todos from localStorage on component mount
  useEffect(() => {
    // Since localStorage isn't available in Claude artifacts, we'll use in-memory storage
    setIsLoaded(true)
  }, [])

  // Add a new todo
  const addTodo = () => {
    if (inputValue.trim() !== "") {
      const newTodo = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false,
        createdAt: new Date().toLocaleString(),
      }
      setTodos((prevTodos) => [...prevTodos, newTodo])
      setInputValue("")
    }
  }

  // Toggle todo completion
  const toggleTodo = (id) => {
    setTodos((prevTodos) => prevTodos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)))
  }

  // Delete a todo
  const deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id))
  }

  // Delete all todos
  const deleteAllTodos = () => {
    setTodos([])
  }

  // Start editing a todo
  const startEdit = (id, text) => {
    setEditingId(id)
    setEditValue(text)
  }

  // Save edited todo
  const saveEdit = (id) => {
    if (editValue.trim() !== "") {
      setTodos((prevTodos) => prevTodos.map((todo) => (todo.id === id ? { ...todo, text: editValue.trim() } : todo)))
    }
    setEditingId(null)
    setEditValue("")
  }

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null)
    setEditValue("")
  }

  // Handle Enter key press
  const handleKeyPress = (e, action, id = null) => {
    if (e.key === "Enter") {
      if (action === "add") {
        addTodo()
      } else if (action === "edit") {
        saveEdit(id)
      }
    }
  }

  // Show loading state until localStorage is loaded
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-800 via-slate-700 to-teal-800 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 via-slate-700 to-teal-800 flex flex-col items-center px-4 py-8 sm:py-16">
      <div className="w-full max-w-md sm:max-w-lg">
        {/* Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-white text-center mb-8 sm:mb-12">
          Just do it.
        </h1>

        {/* Input Section */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="text"
            placeholder="Add a task."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => handleKeyPress(e, "add")}
            className="flex-1 px-4 py-3 bg-slate-800 text-white placeholder-gray-400 rounded-lg border border-slate-600 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400"
          />
          <button
            onClick={addTodo}
            className="px-6 py-3 bg-teal-600 hover:bg-rose-500 text-white font-medium rounded-lg transition-colors duration-200 whitespace-nowrap"
          >
            I Got This!
          </button>
        </div>

        {/* Current Date */}
        <div className="text-center text-gray-300 text-sm mb-8">{new Date().toLocaleString()}</div>

        
          <div className="text-center text-emerald-500 text-md mb-4">
            Total todos: {todos.length} 
          </div>

          {/* Control Buttons */}
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => {
            const allCompleted = todos.every((todo) => todo.completed)
            setTodos((prevTodos) =>
              prevTodos.map((todo) => ({ ...todo, completed: !allCompleted }))
            )
                }}
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors duration-200 ${
            todos.length > 0 && todos.every((todo) => todo.completed)
              ? "bg-teal-500 border-teal-500"
              : "border-gray-400 hover:border-teal-400"
                }`}
                title="Select All"
                disabled={todos.length === 0}
              >
                {todos.length > 0 && todos.every((todo) => todo.completed) && (
            <Check className="w-4 h-4 text-white" />
                )}
              </button>
              <span className="text-white text-sm">Select All</span>
            </div>
            
            <button
              onClick={deleteAllTodos}
              disabled={todos.length === 0}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                todos.length === 0 
                  ? "bg-gray-600 text-gray-400 cursor-not-allowed" 
                  : "bg-red-600 hover:bg-red-700 text-white"
              }`}
              title="Delete All Tasks"
            >
              <Trash2 className="w-4 h-4" />
              Delete All
            </button>
          </div>

          {/* Todo List */}
          <div className="space-y-3">
            {todos.map((todo) => (
              <div
                key={todo.id}
                className="flex items-center gap-3 bg-slate-800 bg-opacity-50 rounded-lg p-4 group hover:bg-opacity-70 transition-all duration-200"
              >
                {/* Checkbox */}
                <button
            onClick={() => toggleTodo(todo.id)}
            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors duration-200 ${
              todo.completed ? "bg-teal-500 border-teal-500" : "border-gray-400 hover:border-teal-400"
            }`}
                >
            {todo.completed && <Check className="w-4 h-4 text-white" />}
                </button>

              
              <div className="flex-1">
              
                {editingId === todo.id ? (
                  <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onKeyPress={(e) => handleKeyPress(e, "edit", todo.id)}
                    className="w-full px-2 py-1 bg-slate-700 text-white rounded border border-slate-600 focus:outline-none focus:border-teal-400"
                    autoFocus
                  />
                ) : (
                  <span className={`text-white ${todo.completed ? "line-through text-gray-400" : ""}`}>
                    {todo.text}
                  </span>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                {editingId === todo.id ? (
                  <>
                    <button
                      onClick={() => saveEdit(todo.id)}
                      className="p-1 text-teal-400 hover:text-teal-300 transition-colors duration-200"
                      title="Save"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="p-1 text-gray-400 hover:text-gray-300 transition-colors duration-200"
                      title="Cancel"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => startEdit(todo.id, todo.text)}
                      className="p-1 text-blue-400 hover:text-blue-300 transition-colors duration-200"
                      title="Edit"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="p-1 text-red-400 hover:text-red-300 transition-colors duration-200"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {todos.length === 0 && (
          <div className="text-center text-shadow-md text-zinc-900 mt-8">
            <p>No tasks yet. Add one above to get started!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App