import React, { useState } from 'react';
import { Edit2, Trash2, Check, Clock, AlertCircle } from 'lucide-react';
import ConfirmDialog from './ConfirmDialog';
import '../styles/TaskCard.css';

function TaskCard({ task, onEdit, onDelete, onToggleComplete }) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleDelete = () => {
    onDelete(task.id);
    setShowDeleteConfirm(false);
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high':
        return <AlertCircle className="priority-icon high" />;
      case 'medium':
        return <Clock className="priority-icon medium" />;
      case 'low':
        return <Clock className="priority-icon low" />;
      default:
        return <Clock className="priority-icon low" />;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className={`task-card ${task.completed ? 'completed' : ''}`}>
      <div className="task-header">
        <div className="task-priority">
          {getPriorityIcon(task.priority)}
          <span className={`priority-label ${task.priority}`}>
            {task.priority?.charAt(0).toUpperCase() + task.priority?.slice(1)}
          </span>
        </div>
        <div className="task-actions">
          <button
            className="action-btn edit-btn"
            onClick={() => onEdit(task)}
            title="Edit task"
          >
            <Edit2 size={16} />
          </button>
          <button
            className="action-btn delete-btn"
            onClick={() => setShowDeleteConfirm(true)}
            title="Delete task"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="task-content">
        <h3 className={`task-title ${task.completed ? 'completed-text' : ''}`}>
          {task.title}
        </h3>
        <p className={`task-description ${task.completed ? 'completed-text' : ''}`}>
          {task.description}
        </p>
      </div>

      <div className="task-footer">
        <div className="task-meta">
          <span className="task-date">Created: {formatDate(task.createdAt)}</span>
          {task.dueDate && (
            <span className="task-due-date">Due: {formatDate(task.dueDate)}</span>
          )}
        </div>
        <button
          className={`completion-btn ${task.completed ? 'completed' : ''}`}
          onClick={() => onToggleComplete(task.id)}
          title={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
          <Check size={16} />
          {task.completed ? 'Completed' : 'Mark Complete'}
        </button>
      </div>

      <ConfirmDialog
        isOpen={showDeleteConfirm}
        title="Delete Task"
        message={`Are you sure you want to delete "${task.title}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteConfirm(false)}
      />
    </div>
  );
}

export default TaskCard;