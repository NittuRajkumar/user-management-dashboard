import '../styles/Loader.css';

function Loader() {
  return (
    <div className="loader-container">
      <div className="loader-spinner" aria-label="Loading"></div>
      <p>Loading users...</p>
    </div>
  );
}

export default Loader;
