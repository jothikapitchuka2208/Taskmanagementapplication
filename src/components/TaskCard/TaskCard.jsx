import React from 'react';
import { useState } from 'react';
import './TaskCard.css';

const TaskCard = ({ onTaskCreate, onClose }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState(' ');
  const [status, setStatus] = useState(' ');
  const [deadline, setDeadline] = useState('');

  const handleSubmit = (e) => {
  e.preventDefault();

  const newTask = {
    id: Date.now(),
    title,
    description,
    priority,
    status,
    deadline
  };

  if (onTaskCreate) {
    onTaskCreate(newTask);
  }

  onClose();
};



  return (
    <div className="modal-overlay">
      <div className="task-card">
        {/* Header Section */}
        <div className="task-header">
          <h2>Add New Task</h2>
          <button className="close-btn">&times;</button>
        </div>

        <form className="task-form">
          {/* Title */}
          <div className="form-group">
            <label htmlFor="title">TASK TITLE</label>
            <input
              id="title"
              type="text"
              placeholder="e.g. Design homepage"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label htmlFor="description">DESCRIPTION</label>
            <textarea
              id="description"
              placeholder="Describe the task..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>
          </div>

          {/* Priority & Status Rows */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="priority">PRIORITY</label>
              <select id="priority" defaultValue="medium" value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="status">STATUS</label>
              <select id="status" defaultValue="todo" value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>
          </div>

         
          <div className="form-group">
            <label htmlFor="deadline">DEADLINE</label>
            <input
              id="deadline"
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />
          </div>

          {/* Action Buttons */}
          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="create-btn" onClick={handleSubmit}>
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskCard;