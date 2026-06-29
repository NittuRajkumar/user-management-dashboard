import { FiChevronDown, FiChevronUp, FiEdit2, FiTrash2 } from 'react-icons/fi';
import '../styles/UserTable.css';
import UserRow from './UserRow.jsx';

function UserTable({ users, sortConfig, onSort, onEdit, onDelete }) {
  const renderSortIcon = (field) => {
    if (sortConfig.field !== field) return <FiChevronDown className="sort-icon inactive" />;
    return sortConfig.direction === 'asc' ? <FiChevronUp className="sort-icon" /> : <FiChevronDown className="sort-icon" />;
  };

  return (
    <div className="table-wrapper">
      <table className="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th onClick={() => onSort('firstName')} className="sortable">
              First Name {renderSortIcon('firstName')}
            </th>
            <th onClick={() => onSort('lastName')} className="sortable">
              Last Name {renderSortIcon('lastName')}
            </th>
            <th onClick={() => onSort('email')} className="sortable">
              Email {renderSortIcon('email')}
            </th>
            <th onClick={() => onSort('department')} className="sortable">
              Department {renderSortIcon('department')}
            </th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <UserRow key={user.id} user={user} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserTable;
