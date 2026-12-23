
import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {

  const url = 'http://localhost:3000/users';
  const [user, setUser] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.get(url);
      const exist = res.data.find(
        (val) => val.email === user.email
      );
      if (exist) {
        alert("Email already registered!");
        return;
      }
      await axios.post(url, user);
      alert("Registration Successful!");
      navigate('/login');
    } catch (error) {
      console.log(error);
      alert("Registration Failed!");
    }
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card border-0 shadow rounded-4">
            <div className="card-body p-4">
              <h2 className="text-center fw-bold mb-2"> Create Account</h2>
              <p className="text-center text-muted mb-4">Join Blogify and share your stories.</p>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input type="text" name="name" className="form-control" placeholder="Enter your name" onChange={handleChange} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input type="email" name="email" className="form-control" placeholder="Enter your email" onChange={handleChange} required/>
                </div>
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input type="password" name="password" className="form-control" placeholder="Create password" onChange={handleChange} required />
                </div>
                <button className="btn btn-primary w-100 mt-3">Register</button>
              </form>

              <p className="text-center mt-4 mb-0"> Already have an account?
                <Link to="/login" className="text-primary ms-1">Login</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
