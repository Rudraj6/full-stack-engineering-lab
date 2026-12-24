
// import React, { useState } from "react";

// const App = () => {
//   const [tasks, setTasks] = useState([
//     { id: 1, title: "Learn React", completed: false },
//     { id: 2, title: "Practice JavaScript", completed: true },
//     { id: 3, title: "Build a MERN project", completed: false }
//   ]);

//   // Mark a task as completed
//   const markCompleted = (id) => {
//     setTasks((prevTasks) =>
//       prevTasks.map((task) =>
//         task.id === id
//           ? { ...task, completed: true }
//           : task
//       )
//     );
//   };

//   // Delete a task
//   const deleteTask = (id) => {
//     setTasks((prevTasks) =>
//       prevTasks.filter((task) => task.id !== id)
//     );
//   };

//   // Calculate completed tasks
//   const completedTasks = tasks.filter(
//     (task) => task.completed
//   ).length;

//   return (
//     <>
//       <h1>Developer Task Manager</h1>

//       <h3>Total Tasks: {tasks.length}</h3>
//       <h3>Completed Tasks: {completedTasks}</h3>

//       {tasks.map((task) => (
//         <div key={task.id}>
//           <h3>{task.title}</h3>

//           <p>
//             Status:{" "}
//             {task.completed ? "Completed" : "Pending"}
//           </p>

//           <button
//             onClick={() => markCompleted(task.id)}
//             disabled={task.completed}
//           >
//             Mark Completed
//           </button>

//           <button onClick={() => deleteTask(task.id)}>
//             Delete Task
//           </button>
//         </div>
//       ))}
//     </>
//   );
// };

// export default App;



import Module07Revision from "./Module07Revision";

const App = () => <Module07Revision />;

export default App;