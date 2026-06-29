import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import '../styles/UserTable.css';

function UserRow({ user, onEdit, onDelete }) {
  return (
    <tr>
      <td>{user.id}</td>
      <td>{user.firstName}</td>
      <td>{user.lastName}</td>
      <td>{user.email}</td>
      <td>{user.department}</td>
      <td className="action-cell">
        <button className="icon-button small" type="button" onClick={() => onEdit(user)} aria-label="Edit user">
          <FiEdit2 size={16} />
        </button>
        <button className="icon-button danger small" type="button" onClick={() => onDelete(user)} aria-label="Delete user">
          <FiTrash2 size={16} />
        </button>
      </td>
    </tr>
  );
}

export default UserRow;
