import { useState, useEffect } from "react";

export default function Todo() {
  // store input values
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  
  // store all todos from backend
  const [todos, setTodos] = useState([]);
  
  // store success/error message
  const [message, setMessage] = useState("");
  
  // store which todo is being edited
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  // fetch all todos when page loads
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = () => {
    fetch("https://todo-mern-backend-yp71.onrender.com/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data))
      .catch((err) => console.log(err));
  };

  // add new todo
  const handleSubmit = () => {
    if (!title || !description) {
      setMessage("Please fill all fields");
      return;
    }

    fetch("https://todo-mern-backend-yp71.onrender.com/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    })
      .then((res) => res.json())
      .then((newTodo) => {
        setTodos([...todos, newTodo]); // add to list
        setTitle("");                  // clear input
        setDescription("");            // clear input
        setMessage("Item added successfully!");
        setTimeout(() => setMessage(""), 3000); // hide message after 3s
      })
      .catch((err) => console.log(err));
  };

  // delete todo
  const handleDelete = (id) => {
    fetch(`https://todo-mern-backend-yp71.onrender.com/todos/${id}`, {
      method: "DELETE",
    }).then(() => {
      setTodos(todos.filter((todo) => todo._id !== id)); // remove from list
    });
  };

  // open edit mode
  const handleEdit = (todo) => {
    setEditId(todo._id);
    setEditTitle(todo.title);
    setEditDescription(todo.description);
  };

  // save edited todo
  const handleUpdate = (id) => {
    fetch(`https://todo-mern-backend-yp71.onrender.com/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editTitle, description: editDescription }),
    })
      .then((res) => res.json())
      .then((updatedTodo) => {
        setTodos(todos.map((todo) =>
          todo._id === id ? updatedTodo : todo
        ));
        setEditId(null); // close edit mode
        setMessage("Item updated successfully!");
        setTimeout(() => setMessage(""), 5000);
      });
  };

  return (
    <>
      {/* Header */}
      <div className="row p-3 bg-success text-light">
        <h1>TODO project with mern stack</h1>
      </div>

      {/* Add Item Form */}
      <div className="row p-3">
        <h3>Add Item</h3>
        {message && <p className="text-success">{message}</p>}
        <div className="form-group d-flex gap-2">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            className="form-control"
            type="text"
          />
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            className="form-control"
            type="text"
          />
          <button className="btn btn-dark" onClick={handleSubmit}>
            Submit
          </button>
        </div>
      </div>

      {/* Todo List */}
      <div className="row p-3">
        <h3>Todo List</h3>
        {todos.length === 0 && <p>No todos yet. Add one above!</p>}
        {todos.map((todo) => (
          <div key={todo._id} className="card p-2 mb-2">
            {editId === todo._id ? (
              // Edit Mode
              <div className="d-flex gap-2">
                <input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="form-control"
                />
                <input
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="form-control"
                />
                <button
                  className="btn btn-success"
                  onClick={() => handleUpdate(todo._id)}
                >
                  Save
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => setEditId(null)}
                >
                  Cancel
                </button>
              </div>
            ) : (
              // View Mode
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h5>{todo.title}</h5>
                  <p className="mb-0">{todo.description}</p>
                </div>
                <div className="d-flex gap-2">
                  <button
                    className="btn btn-warning btn-sm"
                    onClick={() => handleEdit(todo)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(todo._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}