import { Link } from "react-router";

const NotFound = () => {
  return (
    <>
      <h1>404 - Page Not Found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/">Go Home</Link>
    </>
  );
};

export default NotFound;