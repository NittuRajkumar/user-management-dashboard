import { useEffect, useMemo, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { FiPlus, FiFilter } from 'react-icons/fi';
import Header from './components/Header.jsx';
import SearchBar from './components/SearchBar.jsx';
import FilterPopup from './components/FilterPopup.jsx';
import UserTable from './components/UserTable.jsx';
import Pagination from './components/Pagination.jsx';
import UserForm from './components/UserForm.jsx';
import ConfirmDelete from './components/ConfirmDelete.jsx';
import Loader from './components/Loader.jsx';
import EmptyState from './components/EmptyState.jsx';
import { useUsers } from './hooks/useUsers.js';
import { DEFAULT_SORT, ROW_OPTIONS } from './utils/constants.js';
import './styles/App.css';

function App() {
  const {
    users,
    loading,
    error,
    fetchUsers,
    addUser,
    updateUser,
    deleteUser
  } = useUsers();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterValues, setFilterValues] = useState({ firstName: '', lastName: '', email: '', department: '' });
  const [sortConfig, setSortConfig] = useState(DEFAULT_SORT);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleClearFilter = () => {
    setFilterValues({ firstName: '', lastName: '', email: '', department: '' });
    setCurrentPage(1);
  };

  const handleSort = (field) => {
    setSortConfig((prev) => {
      if (prev.field === field) {
        return { field, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
      }
      return { field, direction: 'asc' };
    });
  };

  const filteredUsers = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();

    return users.filter((user) => {
      const matchesSearch = [user.firstName, user.lastName, user.email]
        .some((value) => value.toLowerCase().includes(normalizedSearch));

      const matchesFilter = [
        { value: filterValues.firstName, field: user.firstName },
        { value: filterValues.lastName, field: user.lastName },
        { value: filterValues.email, field: user.email },
        { value: filterValues.department, field: user.department }
      ].every((filter) => {
        return !filter.value || filter.field.toLowerCase().includes(filter.value.trim().toLowerCase());
      });

      return matchesSearch && matchesFilter;
    });
  }, [users, searchQuery, filterValues]);

  const sortedUsers = useMemo(() => {
    const sorted = [...filteredUsers];
    const { field, direction } = sortConfig;

    sorted.sort((a, b) => {
      const first = a[field]?.toLowerCase() || '';
      const second = b[field]?.toLowerCase() || '';

      if (first < second) return direction === 'asc' ? -1 : 1;
      if (first > second) return direction === 'asc' ? 1 : -1;
      return 0;
    });

    return sorted;
  }, [filteredUsers, sortConfig]);

  const pageCount = Math.ceil(sortedUsers.length / rowsPerPage) || 1;
  const currentPageSafe = Math.min(currentPage, pageCount);

  useEffect(() => {
    if (currentPage !== currentPageSafe) {
      setCurrentPage(currentPageSafe);
    }
  }, [currentPage, currentPageSafe]);

  const paginatedUsers = useMemo(() => {
    const start = (currentPageSafe - 1) * rowsPerPage;
    return sortedUsers.slice(start, start + rowsPerPage);
  }, [sortedUsers, currentPageSafe, rowsPerPage]);

  const handleRowsPerPageChange = (value) => {
    setRowsPerPage(value);
    setCurrentPage(1);
  };

  const openAddModal = () => {
    setSelectedUser(null);
    setModalOpen(true);
  };

  const openEditModal = (user) => {
    setSelectedUser(user);
    setModalOpen(true);
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (selectedUser) {
        const updatedUser = await updateUser(selectedUser.id, formData);
        toast.success(`Updated ${updatedUser.firstName} ${updatedUser.lastName}`);
      } else {
        const createdUser = await addUser(formData);
        toast.success(`Added ${createdUser.firstName} ${createdUser.lastName}`);
      }
      setModalOpen(false);
    } catch (error) {
      toast.error(error.message || 'Could not save user.');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      await deleteUser(deleteTarget.id);
      toast.success(`Deleted ${deleteTarget.firstName} ${deleteTarget.lastName}`);
      setDeleteTarget(null);
    } catch (error) {
      toast.error(error.message || 'Could not delete user.');
    }
  };

  const handleRetry = () => {
    fetchUsers();
  };

  return (
    <div className="app-shell">
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar theme="colored" />
      <Header />
      <main className="content-wrapper">
        <section className="panel top-panel">
          <div className="panel-heading">
            <div>
              <h1>User Management Dashboard</h1>
              <p>Manage users, search, filter, sort and update records in real time.</p>
            </div>
            <button className="primary-button" onClick={openAddModal}>
              <FiPlus size={16} /> Add User
            </button>
          </div>
          <div className="action-row">
            <SearchBar value={searchQuery} onChange={handleSearchChange} placeholder="Search by first name, last name or email" />
            <button className="secondary-button" onClick={() => setFilterOpen(true)}>
              <FiFilter size={16} /> Filter
            </button>
          </div>
        </section>

        {loading && <Loader />}
        {error && (
          <div className="error-card">
            <p>Unable to load users. Please check your network and try again.</p>
            <button onClick={handleRetry} className="secondary-button">Retry</button>
          </div>
        )}

        {!loading && !error && (
          <section className="panel table-panel">
            <UserTable
              users={paginatedUsers}
              sortConfig={sortConfig}
              onSort={handleSort}
              onEdit={openEditModal}
              onDelete={(user) => setDeleteTarget(user)}
            />
            {sortedUsers.length === 0 ? (
              <EmptyState message="No Users Found" />
            ) : (
              <Pagination
                currentPage={currentPageSafe}
                pageCount={pageCount}
                rowsPerPage={rowsPerPage}
                options={ROW_OPTIONS}
                onPageChange={setCurrentPage}
                onRowsPerPageChange={handleRowsPerPageChange}
              />
            )}
          </section>
        )}
      </main>

      {filterOpen && (
        <FilterPopup
          values={filterValues}
          onChange={setFilterValues}
          onClose={() => setFilterOpen(false)}
          onApply={() => setFilterOpen(false)}
          onReset={handleClearFilter}
        />
      )}

      {modalOpen && (
        <UserForm
          user={selectedUser}
          onClose={() => setModalOpen(false)}
          onSubmit={handleFormSubmit}
        />
      )}

      {deleteTarget && (
        <ConfirmDelete
          user={deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onConfirm={handleDeleteConfirm}
        />
      )}
    </div>
  );
}

export default App;
