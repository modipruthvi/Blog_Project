
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Home = () => {

  const url = 'http://localhost:3000/blog';
  const [list, setList] = useState([]);

  const getBlog = async () => {
    try {
      const res = await axios.get(url);
      setList(res.data.slice(0, 4));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getBlog();
  }, []);

  return (
    <>
      <div className="bg-primary text-white py-5">
        <div className="container py-5 text-center">
          <h1 className="display-4 fw-bold">Welcome to Blogify</h1>
          <p className="fs-5 mt-3">Share Your Thoughts, Stories and Ideas With The World.</p>
          <Link to="/exploreBlog" className="btn btn-light btn-lg mt-3 px-4">
            Explore Blogs <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>
      </div>

      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Latest Blogs</h2>
          <p className="text-muted">Explore our latest stories and articles.</p>
        </div>

        <div className="row g-4">
          {list.map((item) => (
            <div className="col-md-6 col-lg-3" key={item.id}>
              <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                <img src={item.image} className="card-img-top" alt={item.title} style={{ height: "200px", objectFit: "cover" }}/>
                <div className="card-body">
                  <span className="badge bg-primary mb-2">{item.category}</span>
                  <h5 className="fw-bold">{item.title}</h5>
                  <p className="text-muted small">{item.description}</p>
                  <p className="small text-secondary mb-0"><i className="bi bi-person me-2"></i>{item.author}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <Link to="/exploreBlog" className="btn btn-primary px-4 py-2">
            View All Blogs <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Home;
