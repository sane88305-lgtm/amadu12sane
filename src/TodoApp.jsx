import React, { useState, useEffect } from "react";
import { Trash2, Plus, CheckCircle, Circle } from "lucide-react";

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState("all"); // all, active, completed
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");

  // Load todos from localStorage on mount
  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");
    if (savedTodos) {
      try {
        setTodos(JSON.parse(savedTodos));
      } catch (error) {
        console.error("Failed to load todos:", error);
      }
    }
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (inputValue.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
      createdAt: new Date().toLocaleDateString(),
    };

    setTodos([newTodo, ...todos]);
    setInputValue("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const startEdit = (id, text) => {
    setEditingId(id);
    setEditValue(text);
  };

  const saveEdit = (id) => {
    if (editValue.trim() === "") return;
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: editValue } : todo
      )
    );
    setEditingId(null);
    setEditValue("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue("");
  };

  // Filter todos based on filter state
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const completedCount = todos.filter((todo) => todo.completed).length;
  const activeCount = todos.length - completedCount;

  const handleKeyPress = (e, action) => {
    if (e.key === "Enter") {
      action();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2">✓ My Tasks</h1>
          <p className="text-blue-100">Stay organized and productive</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-xl p-4 text-center text-white">
            <p className="text-3xl font-bold">{todos.length}</p>
            <p className="text-sm text-blue-100">Total Tasks</p>
          </div>
          <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-xl p-4 text-center text-white">
            <p className="text-3xl font-bold">{activeCount}</p>
            <p className="text-sm text-blue-100">Active</p>
          </div>
          <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-xl p-4 text-center text-white">
            <p className="text-3xl font-bold">{completedCount}</p>
            <p className="text-sm text-blue-100">Completed</p>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          {/* Input Section */}
          <div className="flex gap-2 mb-6">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => handleKeyPress(e, addTodo)}
              placeholder="Add a new task..."
              className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-purple-500 transition-colors"
            />
            <button
              onClick={addTodo}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-colors"
            >
              <Plus size={20} />
              Add
            </button>
          </div>

          {/* Filter Buttons */}
          <div className="flex gap-2 mb-6 border-b-2 border-gray-200 pb-4">
            {["all", "active", "completed"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors capitalize ${
                  filter === f
                    ? "bg-purple-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Todo List */}
          <div className="space-y-2">
            {filteredTodos.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  {todos.length === 0
                    ? "No tasks yet. Add one to get started! 🚀"
                    : `No ${filter} tasks. Great job! 🎉`}
                </p>
              </div>
            ) : (
              filteredTodos.map((todo) => (
                <div
                  key={todo.id}
                  className="flex items-center gap-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors group"
                >
                  {/* Checkbox */}
                  <button
                    onClick={() => toggleTodo(todo.id)}
                    className="flex-shrink-0 text-purple-600 hover:text-purple-700 transition-colors"
                  >
                    {todo.completed ? (
                      <CheckCircle size={24} />
                    ) : (
                      <Circle size={24} />
                    )}
                  </button>

                  {/* Todo Text or Edit Input */}
                  {editingId === todo.id ? (
                    <input
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyPress={(e) => handleKeyPress(e, () => saveEdit(todo.id))}
                      autoFocus
                      className="flex-1 px-3 py-2 border-2 border-purple-500 rounded-lg focus:outline-none"
                    />
                  ) : (
                    <p
                      onClick={() => startEdit(todo.id, todo.text)}
                      className={`flex-1 cursor-pointer transition-all ${
                        todo.completed
                          ? "line-through text-gray-400"
                          : "text-gray-800"
                      }`}
                    >
                      {todo.text}
                    </p>
                  )}

                  {/* Date */}
                  <span className="text-xs text-gray-400">{todo.createdAt}</span>

                  {/* Actions */}
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {editingId === todo.id ? (
                      <>
                        <button
                          onClick={() => saveEdit(todo.id)}
                          className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm font-semibold"
                        >
                          Save
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="bg-gray-400 hover:bg-gray-500 text-white px-3 py-1 rounded text-sm font-semibold"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => deleteTodo(todo.id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Clear Completed Button */}
          {completedCount > 0 && (
            <button
              onClick={() => setTodos(todos.filter((todo) => !todo.completed))}
              className="w-full mt-6 py-3 text-red-600 hover:text-red-700 font-semibold border-2 border-red-200 rounded-xl hover:bg-red-50 transition-colors"
            >
              Clear Completed Tasks ({completedCount})
            </button>
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-white text-sm mt-6 opacity-75">
          Tasks are automatically saved to your browser 💾
        </p>
      </div>
    </div>
  );
}
