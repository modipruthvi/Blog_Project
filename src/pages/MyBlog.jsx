
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const MyBlog = () => {

  const url = 'http://localhost:3000/blog';

  const [list, setList] = useState([]);
  const navigate = useNavigate();
  const loginUser = JSON.parse(localStorage.getItem('loginUser'));

  const getBlog = async () => {
    try {
      const res = await axios.get(url);
      const myBlogs = res.data.filter(
        (item) => item.userId === loginUser.id
      );
      setList(myBlogs);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteBlog = async (id) => {
    try {
      await axios.delete(`${url}/${id}`);
      getBlog();
      alert('Blog Deleted Successfully!');
    } catch (error) {
      console.log(error);
    }
  };

  const editBlog = (item) => {
    navigate('/createBlog', {
      state: { editBlog: item }
    });
  };

  useEffect(() => {
    getBlog();
  }, []);

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">My Blogs</h2>
          <p className="text-muted"> Manage your published blogs.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/createBlog')} ><i className="bi bi-plus-lg me-2"></i>Create Blog</button>
      </div>
      <div className="alert alert-primary">
        Total Blogs: <strong>{list.length}</strong>
      </div>
      <div className="row g-4">
        {list.length > 0 ? (
          list.map((item) => (
            <div className="col-md-6 col-lg-4" key={item.id}>
              <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                <img src={item.image} alt={item.title} style={{ height: '200px', objectFit: 'cover' }} />
                <div className="card-body p-4">
                  <span className="badge bg-primary mb-2"> {item.category}</span>
                  <h5 className="fw-bold">{item.title}</h5>
                  <p className="text-muted"> {item.description}</p>
                  <hr />
                  <div className="d-flex gap-2">
                    <button className="btn btn-warning flex-fill" onClick={() => editBlog(item)}><i className="bi bi-pencil me-1"></i>Edit </button>
                    <button className="btn btn-danger flex-fill" onClick={() => deleteBlog(item.id)} ><i className="bi bi-trash me-1"></i> Delete</button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12 text-center py-5">
            <i className="bi bi-journal-x fs-1 text-muted"></i>
            <h4 className="mt-3">No Blogs Found</h4>
            <p className="text-muted"> You haven't published any blogs yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBlog;
