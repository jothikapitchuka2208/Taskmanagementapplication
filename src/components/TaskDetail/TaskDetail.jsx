import React from 'react';

import './TaskDetail.css';

const TaskDetail = ({ task, onBack }) => {


  return (
    <div className="main-content">
      <div className="task-detail-container">

        
        <button
          className="back-link"
          onClick={onBack}
        >
          ← Back to board
        </button>

        
        <span className="badge badge-low">{task.priority}</span>

        
        <h1 className="task-title">{task.title}</h1>

        
        <div className="detail-card meta-card">
          <div className="meta-row">
            <span className="meta-label">Status</span>
            <span className="meta-value status-text">To Do</span>
          </div>

          <div className="meta-row">
            <span className="meta-label">Deadline</span>
            <span className="meta-value">{task.deadline}</span>
          </div>
        </div>

        
        <div className="detail-card description-card">
          <h3 className="section-title">DESCRIPTION</h3>
          <p className="description-text">
             {task.description}
          </p>
        </div>

      </div>
    </div>
  );
};

export default TaskDetail;