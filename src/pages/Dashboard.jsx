import { useState } from "react";
import Navbar from "../components/Navbar";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";

function Dashboard() {

  const [editTodo, setEditTodo] = useState(null);
const [todos, setTodos] = useState([]);
  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <TodoForm
          editTodo={editTodo}
          setEditTodo={setEditTodo}
        />
        <div className="row my-4">

  <div className="col-md-4">
    <div className="card text-center shadow">
      <div className="card-body">
        <h5>Total Todos</h5>
        <h2>{todos.length}</h2>
      </div>
    </div>
  </div>

  <div className="col-md-4">
    <div className="card text-center shadow">
      <div className="card-body">
        <h5>Completed</h5>
        <h2>{todos.filter(todo => todo.completed).length}</h2>
      </div>
    </div>
  </div>

  <div className="col-md-4">
    <div className="card text-center shadow">
      <div className="card-body">
        <h5>Pending</h5>
        <h2>{todos.filter(todo => !todo.completed).length}</h2>
      </div>
    </div>
  </div>

</div>

        <TodoList
          setEditTodo={setEditTodo}
           
  todos={todos}
  setTodos={setTodos}
        />
      </div>
    </>
  );
}

export default Dashboard;