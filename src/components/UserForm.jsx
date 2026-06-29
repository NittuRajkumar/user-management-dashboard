import { useEffect, useState } from 'react';
import { FiX } from 'react-icons/fi';
import '../styles/UserForm.css';
import '../styles/Modal.css';
import { validateUserForm } from '../utils/validators.js';
import { DEPARTMENTS } from '../utils/constants.js';

function UserForm({ user, onClose, onSubmit }) {
  const [formValues, setFormValues] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: 'IT'
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (user) {
      setFormValues({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        department: user.department
      });
    }
  }, [user]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const handleChange = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateUserForm(formValues);
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    await onSubmit(formValues);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-header">
          <div>
            <h2>{user ? 'Edit User' : 'Add New User'}</h2>
            <p>Enter the user details below to {user ? 'update' : 'create'} the record.</p>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close form">
            <FiX size={20} />
          </button>
        </div>

        <form className="user-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <label>
              First Name
              <input
                type="text"
                value={formValues.firstName}
                onChange={(event) => handleChange('firstName', event.target.value)}
                placeholder="Enter first name"
              />
              {errors.firstName && <span className="field-error">{errors.firstName}</span>}
            </label>
            <label>
              Last Name
              <input
                type="text"
                value={formValues.lastName}
                onChange={(event) => handleChange('lastName', event.target.value)}
                placeholder="Enter last name"
              />
              {errors.lastName && <span className="field-error">{errors.lastName}</span>}
            </label>
            <label>
              Email
              <input
                type="email"
                value={formValues.email}
                onChange={(event) => handleChange('email', event.target.value)}
                placeholder="Enter email address"
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </label>
            <label>
              Department
              <select value={formValues.department} onChange={(event) => handleChange('department', event.target.value)}>
                {DEPARTMENTS.map((department) => (
                  <option key={department} value={department}>{department}</option>
                ))}
              </select>
              {errors.department && <span className="field-error">{errors.department}</span>}
            </label>
          </div>

          <div className="modal-actions">
            <button className="outline-button" type="button" onClick={onClose}>Cancel</button>
            <button className="primary-button" type="submit">{user ? 'Save Changes' : 'Add User'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UserForm;
