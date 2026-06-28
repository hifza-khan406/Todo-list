import { useState, useEffect } from "react";
import { addTodo, updateTodo } from "../services/todoService";
import { toast } from "react-toastify";
function TodoForm({ editTodo, setEditTodo }) {
  const [todo, setTodo] = useState({
    title: "",
    description: "",
    priority:"Medium",        
    dueDate:"",
    
  });

  // Input Change
  const handleChange = (e) => {
    setTodo({
      ...todo,
      [e.target.name]: e.target.value,
    });
  };

  // Edit Mode
  useEffect(() => {
    if (editTodo) {
      setTodo({
        title: editTodo.title,
        description: editTodo.description,
        priority:editTodo.priority,
          dueDate: editTodo.dueDate,
        
      });
    }
  }, [editTodo]);

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editTodo) {
        await updateTodo(editTodo.id, todo);

        toast.success("Todo Updated Successfully");

        setEditTodo(null);
      } else {
        await addTodo(todo);

       toast.success("Todo Added Successfully");
      }

      setTodo({
        title: "",
        description: "",
         priority: "Medium",
  dueDate: "",
      });

    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="card shadow p-4 mb-4">
      <h4>{editTodo ? "Update Todo" : "Add New Todo"}</h4>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="title"
          className="form-control mt-3"
          placeholder="Enter Todo"
          value={todo.title}
          onChange={handleChange}
        />

        <textarea
          name="description"
          className="form-control mt-3"
          placeholder="Description"
          value={todo.description}
          onChange={handleChange}
        ></textarea>
        <div className="mt-3">
  <label className="form-label">Priority</label>

  <select
    name="priority"
    className="form-select"
    value={todo.priority}
    onChange={handleChange}
  >
    <option value="High">🔴 High</option>
    <option value="Medium">🟡 Medium</option>
    <option value="Low">🟢 Low</option>
  </select>
</div>
<div className="mt-3">
  <label className="form-label">Due Date</label>

  <input
    type="date"
    name="dueDate"
    className="form-control"
    value={todo.dueDate}
    onChange={handleChange}
  />
</div>

        <button className="btn btn-primary mt-3" type="submit">
          {editTodo ? "Update Todo" : "Add Todo"}
        </button>

      </form>
    </div>
  );
}

export default TodoForm;