import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="card p-10 text-center space-y-4">
        <h1 className="text-3xl font-display">Page not found</h1>
        <Link className="text-accent text-sm font-semibold" to="/app">
          Return to dashboard
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
