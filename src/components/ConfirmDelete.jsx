import { useEffect } from 'react';
import { FiTrash2, FiX } from 'react-icons/fi';
import '../styles/Modal.css';

function ConfirmDelete({ user, onClose, onConfirm }) {
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="confirm-modal">
        <div className="modal-header">
          <div>
            <h2>Delete User</h2>
            <p>Confirm deletion of this user. This action cannot be undone.</p>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close delete modal">
            <FiX size={20} />
          </button>
        </div>

        <div className="delete-content">
          <FiTrash2 size={42} className="danger-icon" />
          <p>
            Are you sure you want to remove <strong>{user.firstName} {user.lastName}</strong> from the dashboard?
          </p>
        </div>

        <div className="modal-actions">
          <button className="outline-button" type="button" onClick={onClose}>Cancel</button>
          <button className="danger-button" type="button" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDelete;
