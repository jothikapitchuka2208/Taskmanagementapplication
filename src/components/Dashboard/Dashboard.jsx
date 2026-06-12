import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TaskDetail from "../TaskDetail/TaskDetail";
import TaskCard from '../TaskCard/TaskCard';

import './Dashboard.css';
const Dashboard = () => {
  const navigate = useNavigate();
  const [selectedTask, setSelectedTask] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // const [filter, setFilter] = useState('ALL');
  
  const [tasks, setTasks] = useState({
    todo: [
      {
        id: 1,
        title: 'Brainstorming',
        description: 'Brainstorming brings team members’ diverse experience into play. Run timed ideation rounds, capture every idea without judgement, then cluster.',
        priority: 'LOW',
        deadline: 'December 5, 2024'
      },
      {
        id: 2,
        title: 'Research',
        description: 'User research helps you to create an optimal product for users. Plan interviews and contextual inquiry, synthesize findings.',
        priority: 'HIGH',
        deadline: 'December 6, 2024'
      },
      {
        id: 3,
        title: 'Wireframes',
        description: 'Low fidelity wireframes include the most basic content and visuals. Map primary flows, empty states, and error paths.',
        priority: 'HIGH',
        deadline: 'December 5, 2024'
      },
    ],
    inProgress: [
      {
        id: 4,
        title: 'Onboarding Illustrations',
        description: 'Create engaging illustrations for onboarding flow. Establish a consistent character style, export assets for light and dark themes.',
        priority: 'LOW',
        deadline: 'December 5, 2024'
      },
      {
        id: 5,
        title: 'Moodboard',
        description: 'Build a visual moodboard for the new design direction. Collect typography, color, photography, and spatial references.',
        priority: 'LOW',
        deadline: 'December 6, 2024'
      },
    ],
    done: [
      {
        id: 6,
        title: 'Mobile App Design',
        description: 'Design the complete mobile app screens. Cover navigation patterns, accessibility targets, responsive breakpoints.',
        priority: 'MEDIUM',
        status: 'COMPLETED',
        deadline: 'December 6, 2024'
      },
      {
        id: 7,
        title: 'Design System',
        description: 'Adapt the UI from what you did before. Define tokens for spacing and color, publish documentation.',
        priority: 'MEDIUM',
        status: 'COMPLETED',
        deadline: 'December 6, 2024'
      },
    ],
  });

  const handleTaskClick = (task) => {
    setSelectedTask(task);
  };
  

  const handleDelete = (column, id) => {
    setTasks(prev => ({
      ...prev,
      [column]: prev[column].filter(task => task.id !== id)
    }));
  };

  const renderTask = (task, column) => (
    
    <div key={task.id} className={`task-card priority-${task.priority.toLowerCase()}`} onClick={() => handleTaskClick(task)}>
      <div className="task-header">
         <span className={`priority-label priority-${task.priority.toLowerCase()}`}>
          {task.priority}
        </span><br/>
        <h3>{task.title}</h3>
        <button className="delete-btn" onClick={() => handleDelete(column, task.id)}>Delete</button>
      </div>
      <p className="task-desc">{task.description}</p>
      <div className="task-footer">
        {/* <span className={`priority-label priority-${task.priority.toLowerCase()}`}>
          {task.priority}
        </span> */}
        <span className="deadline"><span className="deadline-label">Deadline:</span>{task.deadline}</span>
        
  <select>
  <option value="ALL">All priorities</option>
  <option value="To Do">To Do</option>
  <option value="In Progress">In Progress</option>
  <option value="Done">Done</option>
</select>

      </div>
    </div>

   


  );

const handleLogout = () => {
  localStorage.removeItem('token');
  navigate('/login');
};

  return (
    <div className="dashboard-layout">

{isModalOpen && (
  <TaskCard
  onClose={() => setIsModalOpen(false)}
  onTaskCreate={(task) => {
    setTasks((prev) => {
      if (task.status === "todo") {
        return {
          ...prev,
          todo: [...prev.todo, task],
        };
      }

      if (task.status === "in-progress") {
        return {
          ...prev,
          inProgress: [...prev.inProgress, task],
        };
      }

      if (task.status === "done") {
        return {
          ...prev,
          done: [...prev.done, task],
        };
      }

      return prev;
    });

    setIsModalOpen(false);
  }}
/>
)}

      <div className="left-panel">
        <h1>Task Manager</h1>
        <h2>Project Dashboard</h2>


        <div className = "bottom">
        <button className="add-task-btn" onClick={() => setIsModalOpen(true)}>+ Add Task</button>
        <button className="logout-btn" type = "submit" onClick = {handleLogout}>
          Logout
        </button>
      </div>
      </div>
      
      <main className="task-dashboard">
        

      <div className="filter-bar">
  <label>Filter by Priority: </label>

  <select>
    <option value="ALL">All priorities</option>
    <option value="LOW">Low</option>
    <option value="MEDIUM">Medium</option>
    <option value="HIGH">High</option>
  </select>
</div>
        {selectedTask ? (
          <TaskDetail
            task={selectedTask}
            onBack={() => setSelectedTask(null)}
          />
        ) : (
          <>
            <h1>Task Manager</h1>
        <div className="columns">
          <div className="column">
            <h2 className="column-title-todo">TO DO</h2>
            {tasks.todo.map(task => renderTask(task, 'todo'))}
          </div>

          <div className="column">
            <h2 className="column-title-in-progress">IN PROGRESS</h2>
            {tasks.inProgress.map(task => renderTask(task, 'inProgress'))}
          </div>

          <div className="column">
            <h2 className="column-title-done">DONE</h2>
            {tasks.done.map(task => renderTask(task, 'done'))}
          </div>
            </div>
          </>
        )}
      </main>
      {/* {isModalOpen && <TaskCard onClose={() => setIsModalOpen(false)} />} */}

      {isModalOpen && (
      <TaskCard
        onClose={() => setIsModalOpen(false)}
        onTaskCreate={(task) => {
          setTasks(prev => ({
            ...prev,
            todo: [...prev.todo, task]
          }));
          setIsModalOpen(false);
        }}
      />
    )}




  
  
  



    </div>



     







  );
};

export default Dashboard;