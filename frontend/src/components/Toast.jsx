import React, { useEffect } from 'react';

export default function Toast({ message, type, onClose }) {
  useEffect(() => {
    if (type === 'success' || type === 'error') {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [type, onClose]);

  if (!message) return null;

  return (
    <div className={`toast toast-${type}`}>
      <div className="toast-content">
        <span>{message}</span>
        {type !== 'loading' && (
          <button className="toast-close" onClick={onClose}>
            &times;
          </button>
        )}
      </div>
    </div>
  );
}
