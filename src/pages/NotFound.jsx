import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4">
      <h1 className="text-6xl font-bold text-green-700">404</h1>
      <p className="text-gray-600">Page not found!</p>
      <Link to="/" className="btn bg-green-700 text-white">
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;