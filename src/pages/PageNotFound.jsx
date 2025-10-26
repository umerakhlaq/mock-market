import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";

export default function PageNotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-9xl font-bold text-blue-600 mb-4">404</div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Page Not Found</h1>
        <p className="text-gray-600 text-lg mb-8">
          Sorry, we couldn't find the page you're looking for. The page might have been moved or doesn't exist.
        </p>
        <div className="space-y-4">
          <Link 
            to="/"
            className="inline-flex items-center bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors duration-300"
          >
            <Home className="w-5 h-5 mr-2" />
            Back to Home
          </Link>
          <button 
            onClick={() => window.history.back()}
            className="block text-blue-600 hover:text-blue-700 font-medium transition-colors duration-300"
          >
            <ArrowLeft className="w-4 h-4 inline mr-1" />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}