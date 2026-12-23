
import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ExploreBlog from './pages/ExploreBlog';
import CreateBlog from './pages/CreateBlog';
import MyBlog from './pages/MyBlog';
import BlogDetails from './pages/BlogDetails';

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/exploreBlog" element={<ExploreBlog />} />
        <Route path="/createBlog" element={<CreateBlog />} />
        <Route path="/myBlog" element={<MyBlog />} />
        <Route path="/blogDetails/:id" element={<BlogDetails />} />
      </Routes>
    </>
  );
};

export default App;
