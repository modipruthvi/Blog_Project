
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const BlogDetails = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const url = 'http://localhost:3000/blog';

  const [blog, setBlog] = useState({});
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Get Blog
  const getBlog = async () => {
    try {
      const res = await axios.get(url);
      const data = res.data.find(
        (item) => String(item.id) === String(id)
      );
      setBlog(data || {});
      setList(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    getBlog();
  }, [id]);

  // Same Author Blogs
  const authorBlogs = list.filter(
    (item) =>
      item.author === blog.author &&
      String(item.id) !== String(blog.id)
  );

  if (loading) {
    return (
      <div className="container text-center py-5">
        Loading...
      </div>
    );
  }

  if (!blog.id) {
    return (
      <div className="container text-center py-5">
        <h4>Blog Not Found</h4>
        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate('/exploreBlog')}
        >
          Back to Explore
        </button>
      </div>
    );
  }

  return (

    <div className="container py-5">

      <button
        className="btn btn-outline-primary mb-4"
        onClick={() => navigate('/exploreBlog')}
      >
        <i className="bi bi-arrow-left me-2"></i>
        Back to Explore
      </button>

      <div className="row g-4">

        {/* LEFT SIDE - SELECTED BLOG */}
        <div className="col-lg-8">

          <div className="card border-0 shadow-sm rounded-3 overflow-hidden">

            <img
              src={blog.image}
              alt={blog.title}
              className="w-100"
              style={{
                height: '350px',
                objectFit: 'cover'
              }}
            />

            <div className="card-body p-4">

              <span className="badge bg-primary mb-3">
                {blog.category}
              </span>

              <h2 className="fw-bold mb-3">
                {blog.title}
              </h2>

              <p className="text-muted">
                <i className="bi bi-person-circle me-2"></i>
                {blog.author}
              </p>

              <hr />

              <p
                className="text-secondary"
                style={{
                  fontSize: '17px',
                  lineHeight: '1.8',
                  whiteSpace: 'pre-wrap'
                }}
              >
                {blog.description}
              </p>

            </div>

          </div>

        </div>

        {/* RIGHT SIDE - SAME AUTHOR BLOGS */}
        <div className="col-lg-4">

          <div className="border rounded-3 p-3">

            <h5 className="fw-bold text-center mb-4">
              MORE BY {blog.author?.toUpperCase()}
            </h5>

            {authorBlogs.length > 0 ? (

              authorBlogs.map((item) => (

                <div
                  key={item.id}
                  className="mb-4"
                  style={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/blogDetails/${item.id}`)}
                >

                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-100 rounded-2"
                    style={{
                      height: '140px',
                      objectFit: 'cover'
                    }}
                  />

                  <h6 className="fw-bold mt-2 mb-1">
                    {item.title}
                  </h6>

                  <small className="text-muted">
                    {item.category}
                  </small>

                </div>

              ))

            ) : (

              <p className="text-muted text-center">
                No other blogs by this author.
              </p>

            )}

          </div>

        </div>

      </div>

    </div>
  );
};

export default BlogDetails;
