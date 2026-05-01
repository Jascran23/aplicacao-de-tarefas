import { useContext } from "react";
import { Link } from "react-router-dom";
import { TaskContext } from "../context/TaskContext";



function Home() {
  const { tasks, removeTask } = useContext(TaskContext);

  return (
    <div className="container">
      <h1>Lista de Tarefas</h1>

      <Link to="/add-task">
        Nova tarefa
      </Link>

      {tasks.map((task) => (
        <div key={task.id} className="task-item">
          <h3 className="task-item-text">{task.title}</h3>

          <button className="task-item-button" onClick={() => removeTask(task.id)}>
            Excluir
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;