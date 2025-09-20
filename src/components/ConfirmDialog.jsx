import React from 'react';
import { AlertTriangle, Check, X } from 'lucide-react';
import '../styles/ConfirmDialog.css';

function ConfirmDialog({ isOpen, title, message, onConfirm, onCancel }) {
  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onCancel();
    }
  };

  return (
    <div className="confirm-backdrop" onClick={handleBackdropClick}>
      <div className="confirm-dialog">
        <div className="confirm-header">
          <AlertTriangle className="confirm-icon" />
          <h3 className="confirm-title">{title}</h3>
        </div>
        
        <div className="confirm-content">
          <p className="confirm-message">{message}</p>
        </div>
        
        <div className="confirm-actions">
          <button className="btn btn-secondary" onClick={onCancel}>
            <X size={16} />
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm}>
            <Check size={16} />
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;