
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const ExploreBlog = () => {

  const url = 'http://localhost:3000/blog';
  const navigate = useNavigate();

  const [list, setList] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 5;


  const getBlog = async () => {
    try {
      const res = await axios.get(url);
      setList(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getBlog();
  }, []);
  
  useEffect(() => {
  setCurrentPage(1);
}, [search, category, sort]);

  const filterBlog = list
    .filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((item) =>
      category === '' ? true : item.category === category
    )
    .sort((a, b) => {
      if (sort === 'asc') {
        return a.title.localeCompare(b.title);
      }
      if (sort === 'desc') {
        return b.title.localeCompare(a.title);
      }
      if (sort === 'newest') {
        return b.id.localeCompare(a.id);
      }
      return 0;
    });

    const lastIndex = currentPage * blogsPerPage;
    const firstIndex = lastIndex - blogsPerPage;
    const currentBlogs = filterBlog.slice(firstIndex, lastIndex);
    const totalPages = Math.ceil(filterBlog.length / blogsPerPage);

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">Explore Blogs</h1>
        <p className="text-muted">Discover stories, ideas and knowledge from our community.</p>
      </div>

      <div className="row g-3 mb-5">
        <div className="col-md-5">
          <input type="text" className="form-control form-control-lg" placeholder="Search blog by title..." value={search} onChange={(e) => setSearch(e.target.value)}/>
        </div>
        <div className="col-md-3">
          <select className="form-select form-select-lg" value={category} onChange={(e) => setCategory(e.target.value)} >
            <option value="">All Categories</option>
            <option value="Technology">Technology</option>
            <option value="Programming">Programming</option>
            <option value="Education">Education</option>
            <option value="Business">Business</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="Travel">Travel</option>
          </select>
        </div>

        <div className="col-md-4">
          <select className="form-select form-select-lg" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">Default Sorting</option>
            <option value="asc">Title: A to Z</option>
            <option value="desc">Title: Z to A</option>
            <option value="newest">Newest First</option>
          </select>
        </div>
      </div>

      <h5 className="fw-bold mb-4">{filterBlog.length} Blogs Found</h5>

        <div className="d-flex flex-column gap-4">
            {filterBlog.length > 0 ? (
                currentBlogs.map((item) => (
                <div
                    className="card border-0  rounded-3 overflow-hidden"
                    key={item.id}
                    onClick={() => navigate(`/blogDetails/${item.id}`)}
                    onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)'}
                    onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
                >
                    <div className="row g-0">
                        <div className="col-md-4">
                            <img src={item.image} alt={item.title} className="img-fluid w-100 h-100" style={{ minHeight: "230px", maxHeight: "260px", objectFit: "cover" }} />
                        </div>

                        <div className="col-md-8">
                            <div className="card-body p-4">
                                <span className="badge bg-primary mb-3"> {item.category} </span>
                                <h4 className="fw-bold mb-3"> {item.title}</h4>
                                <p className="text-muted mb-4"> {item.description}</p>
                                <hr />
                                <div className="d-flex align-items-center text-secondary">
                                    <i className="bi bi-person-circle fs-5 me-2"></i>
                                    <span>{item.author}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                ))
            ) : (
                <div className="text-center py-5">
                <i className="bi bi-search fs-1 text-muted"></i>
                <h4 className="mt-3">No Blogs Found</h4>
                <p className="text-muted"> Try another search or category.</p>
                </div>
            )}
            {totalPages > 1 && (
            <nav className="mt-4">
                <ul className="pagination justify-content-center">
                  <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                      <button className="page-link" onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage === 1} > Previous</button>
                  </li>
                  {Array.from({ length: totalPages }, (_, index) => (
                      <li key={index} className={`page-item ${currentPage === index + 1 ? 'active' : ''}`} >
                      <button className="page-link" onClick={() => setCurrentPage(index + 1)} > {index + 1}</button>
                      </li>
                  ))}
                  <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                      <button className="page-link" onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage === totalPages} >Next</button>
                  </li>
                </ul>
            </nav>
            )}
        </div>
    </div>
  );
};

export default ExploreBlog;
