import { useState } from "react";
import "./App.css";
import TaskCard from "./components/task-card/TaskCard";
import Modal from "./components/modal/Modal";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTaskName, setNewTaskName] = useState("");
  const [editingTask, setEditingTask] = useState(null);

  const [tasks, setTasks] = useState([
    {
      id: "T-1",
      name: "Create a Design System for Enum Workspace.",
      status: "Todo",
      dueDate: new Date(2022, 5, 23),
      completed: false,
    },
    {
      id: "T-2",
      name: "12 Create a Design System for Enum Workspace.",
      status: "In Progress",
      dueDate: new Date(2022, 7, 24),
      completed: false,
    },
  ]);

  const activeTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);

  function handleToggleCompleted(taskId) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              completed: !task.completed,
              previosStatus: !task.completed ? task.status : undefined,
              status: !task.completed
                ? "Competed"
                : task.previosStatus || "Todo",
            }
          : task
      )
    );
  }

  function handleAddTask(e) {
    e.preventDefault();

    if (editingTask) {
      const updatedTasks = tasks.map((task) =>
        task.id === editingTask.id ? { ...task, name: newTaskName } : task
      );
      setTasks(updatedTasks);
      setEditingTask(null);
    } else {
      // Add new task
      const newTask = {
        id: `T-${tasks.length + 1}`,
        name: newTaskName,
        status: "Todo",
        dueDate: new Date(),
        completed: false,
      };
      setTasks([...tasks, newTask]);
    }

    // Reset input
    setNewTaskName("");
    //Close Modal
    setIsModalOpen(false);
  }

  function handleDeleteTask(taskId) {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  }

  function handleEditTask(taskId) {
    const taskToEdit = tasks.find((task) => task.id === taskId);
    setEditingTask(taskToEdit);
    setNewTaskName(taskToEdit.name);
    setIsModalOpen(true);
  }

  return (
    <div className="app-container">
      {/* Add Button */}
      <div className="add-btn-container">
        {/* Open Modal */}
        <button className="add-btn" onClick={() => setIsModalOpen(true)}>
          Add +
        </button>
      </div>
      {/* Task Section */}
      <div className="tasks-section-container">
        <div className="todo-tasks-container">
          <h2>Active Tasks</h2>
          <div className="tasks-list">
            {activeTasks.map((task) => (
              <TaskCard
                key={task.id}
                {...task}
                onToggleCompleted={handleToggleCompleted}
                onDeleteTask={handleDeleteTask}
                onEditTask={handleEditTask}
              />
            ))}
          </div>
        </div>
        <div className="inprogress-tasks-container">
          <h2>Completed</h2>
          <div className="tasks-list">
            {completedTasks.map((task) => (
              <TaskCard
                key={task.id}
                {...task}
                onToggleCompleted={handleToggleCompleted}
                onDeleteTask={handleDeleteTask}
                onEditTask={handleEditTask}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)}>
          <form onSubmit={handleAddTask}>
            <input
              type="text"
              onChange={(e) => setNewTaskName(e.target.value)}
              value={newTaskName}
              placeholder="Enter task name"
              required
            />
            {/* Submit button */}
            <button type="submit">
              {editingTask ? "Save Changes" : "Ad Task"}
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
export default App;
