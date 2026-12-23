import React, { useState,useEffect } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';

const CreateBlog = () => {

  const url = 'http://localhost:3000/blog';
  const location = useLocation();

  const [blog,setBlog] = useState({});
  const [list,setList] = useState([]);
  const [editId,seteditId] = useState(null);

  const handelchange = (e) =>{
    const {name,value} = e.target;
    setBlog({...blog,[name]:value});
  }

  const handelsubmit = (e) =>{
    e.preventDefault();
    if(editId == null){
      createBlog(blog);
    }else{
      updateBlog(editId,blog);
      seteditId(null);
    }
    setBlog({});
  }


  const createBlog = async () => {
  try {
    const loginUser = JSON.parse(localStorage.getItem('loginUser'));
    const newBlog = {
      ...blog,
      author: loginUser.name,
      userId: loginUser.id
    };
    const res = await axios.post(url, newBlog);
    console.log(res);
    await getBlog();
    setBlog({});
  } catch (error) {
    console.log(error);
  }
}

const updateBlog = async (id, data) => {
  try {
    await axios.patch(`${url}/${id}`, data);
    alert('Blog Updated Successfully!');
    setBlog({});
    seteditId(null);
  } catch (error) {
    console.log(error);
  }
};

 useEffect(() => {
  if (location.state && location.state.editBlog) {
    setBlog(location.state.editBlog);
    seteditId(location.state.editBlog.id);
  }
}, []);

  return (
    <>
      <div className='container '>
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card  mt-5 mb-5 border-0 shadow-lg rounded-4 ">
              <div className="card-body p-4">
                <div className=' text-center'>
                  <div className="fs-1 text-primary mb-3">
                    <i className="bi bi-pencil-square"></i>
                  </div>
                    <h2 className='fw-bold'>Create New Blog</h2>
                    <p className='text-muted'>Share your Thoughts and ideas.</p>
                </div> 
                <form action="" onSubmit={handelsubmit}>
                  <div className='mb-3'>
                    <label htmlFor="title" className='form-label fw-semibold'><i className="bi bi-tags-fill me-2"></i>Blog Title</label>
                    <input type="text" name='title' className='form-control' placeholder='Enter Your Title' onChange={handelchange} value={blog.title || ''} required />
                  </div>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="name" className='form-label fw-semibold'><i className='bi bi-person me-2'></i>Author Name</label>
                      <input type="text" name='author' className='form-control' placeholder=' Enter Author Name' onChange={handelchange}  value={blog.author || JSON.parse(localStorage.getItem('loginUser'))?.name || ''} readOnly />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="category" className='form-label fw-semibold'><i className='bi bi-grid me-2'></i>Category</label>
                      <select name="category" className='form-select' id="category" onChange={handelchange} value={blog.category || ''} required>
                        <option value="">Select Category</option>
                        <option value="Technology">Technology</option>
                        <option value="Programming">Programming</option>
                        <option value="Education">Education</option>
                        <option value="Business">Business</option>
                        <option value="Lifestyle">Lifestyle</option>
                        <option value="Travel">Travel</option>
                      </select>
                    </div>
                  </div>
                  <div className='mb-3'>
                    <label htmlFor="img" className='form-label fw-semibold'><i className='bi bi-image me-2'></i>Blog Img URL</label>
                    <input type="url" name='image' className='form-control' placeholder='https://example.com/image.jpg' onChange={handelchange} value={blog.image || ''} required />
                  </div>
                  <div className='mb-3'>
                    <label htmlFor="description" className='form-label fw-semibold'><i className='bi bi-text-paragraph me-2'></i> Description</label>
                    <textarea name="description" id="description" className='form-control' rows={5} placeholder='Enter Your Thought...' onChange={handelchange} value={blog.description || ''} required></textarea>
                  </div>
                    <button type='submit' className='btn btn-primary w-100 mt-2'><i className="bi bi-send me-2"></i>{editId == null ? "Publish Blog" : "Update Blog"}</button>
                </form>   
              </div>
            </div>
          </div>
        </div>
      </div>
     
    </>
  )
}

export default CreateBlog;
