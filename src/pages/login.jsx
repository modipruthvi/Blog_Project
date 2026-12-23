
import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {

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
      const data = res.data.find(
        (val) =>
          val.email === user.email &&
          val.password === user.password
      );
      if (data) {
       localStorage.setItem('loginUser', JSON.stringify(data));
        console.log("Login Event Sent");
        window.dispatchEvent(new Event('loginChange'));
        alert('Login Successful!');
        navigate('/myBlog');
      } else{
            alert('Invalid Email or Password!');
            }
      } catch(error){
        console.log(error);
        alert('Login Failed!');
      }
   };

  return (
    <div className="container mt-5 mb-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card border-0 shadow rounded-4">
            <div className="card-body p-4">
              <h2 className="text-center fw-bold mb-2"> Welcome Back! </h2>
              <p className="text-center text-muted mb-4"> Login to your Blogify account. </p>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input type="email" name="email" className="form-control" placeholder="Enter your email" onChange={handleChange} required/>
                </div>
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input type="password" name="password" className="form-control" placeholder="Enter your password" onChange={handleChange} required/>
                </div>
                <button className="btn btn-primary w-100 mt-3"> Login </button>
              </form>
              <p className="text-center mt-4 mb-0"> Don't have an account?
                <Link to="/register" className="text-primary ms-1"> Register </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
