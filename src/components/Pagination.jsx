import '../styles/Pagination.css';

function Pagination({ currentPage, pageCount, rowsPerPage, options, onPageChange, onRowsPerPageChange }) {
  const pageNumbers = [];
  for (let i = 1; i <= pageCount; i += 1) {
    pageNumbers.push(i);
  }

  return (
    <div className="pagination-panel">
      <div className="page-size-control">
        <label htmlFor="rows-per-page">Rows per page:</label>
        <select id="rows-per-page" value={rowsPerPage} onChange={(event) => onRowsPerPageChange(Number(event.target.value))}>
          {options.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>

      <div className="page-controls">
        <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage <= 1}>
          Previous
        </button>
        <div className="page-buttons">
          {pageNumbers.map((page) => (
            <button
              key={page}
              className={page === currentPage ? 'active' : ''}
              type="button"
              onClick={() => onPageChange(page)}
            >
              {page}
            </button>
          ))}
        </div>
        <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage >= pageCount}>
          Next
        </button>
      </div>
    </div>
  );
}

export default Pagination;
