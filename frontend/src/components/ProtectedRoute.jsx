import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  // Check if the user has a token saved in their browser
  const token = localStorage.getItem('token');

  // If there is no token, kick them back to the login page
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // If they have a token, allow them to view the page
  return children;
}