
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {

  const [loginUser, setLoginUser] = useState(
    JSON.parse(localStorage.getItem('loginUser'))
  );

  const navigate = useNavigate();

  useEffect(() => {
  const checkUser = () => {
    setLoginUser(JSON.parse(localStorage.getItem('loginUser')));
  };
  checkUser();
  window.addEventListener('loginChange', checkUser);
  return () => {
    window.removeEventListener('loginChange', checkUser);
  };
}, []);

  const handleLogout = () => {
    localStorage.removeItem('loginUser');
    setLoginUser(null);
    alert('Logout Successful!');
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm">
      <div className="container">

        <Link className="navbar-brand fw-bold fs-3 text-primary" to="/">
          <i className="bi bi-journal-text me-2"></i>
          Blogify
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">

            {!loginUser && (
              <Link className="nav-link" to="/">
                Home
              </Link>
            )}

            <li className="nav-item">
              <Link className="nav-link" to="/exploreBlog">
                Explore Blog
              </Link>
            </li>

            {loginUser ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/myBlog">
                    My Blog
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/createBlog">
                    Create Blog
                  </Link>
                </li>

                <li className="nav-item ms-lg-2">
                  <button
                    className="btn btn-danger px-4"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">
                    Login
                  </Link>
                </li>

                <li className="nav-item ms-lg-2">
                  <Link className="btn btn-primary px-4" to="/register">
                    Register
                  </Link>
                </li>
              </>
            )}

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
