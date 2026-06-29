import { useEffect } from 'react';
import { FiX } from 'react-icons/fi';
import '../styles/FilterPopup.css';

function FilterPopup({ values, onChange, onClose, onApply, onReset }) {
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="filter-modal">
        <div className="modal-header">
          <div>
            <h2>Filter Users</h2>
            <p>Refine results using the fields below.</p>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close filter">
            <FiX size={20} />
          </button>
        </div>

        <div className="filter-grid">
          <label>
            First Name
            <input
              type="text"
              value={values.firstName}
              onChange={(event) => onChange({ ...values, firstName: event.target.value })}
              placeholder="Search first name"
            />
          </label>
          <label>
            Last Name
            <input
              type="text"
              value={values.lastName}
              onChange={(event) => onChange({ ...values, lastName: event.target.value })}
              placeholder="Search last name"
            />
          </label>
          <label>
            Email
            <input
              type="text"
              value={values.email}
              onChange={(event) => onChange({ ...values, email: event.target.value })}
              placeholder="Search email"
            />
          </label>
          <label>
            Department
            <input
              type="text"
              value={values.department}
              onChange={(event) => onChange({ ...values, department: event.target.value })}
              placeholder="Search department"
            />
          </label>
        </div>

        <div className="modal-actions">
          <button className="outline-button" onClick={onReset}>Reset</button>
          <button className="primary-button" onClick={onApply}>Apply</button>
        </div>
      </div>
    </div>
  );
}

export default FilterPopup;
