import React, { useState } from 'react'
import './Navbar.css'
import { NavLink } from 'react-router-dom'
const Navbar = ({setCategory , setSearch}) => {

  const [input , setInput] = useState('')

  const hadleChange = (e) => {
  e.preventDefault();       
  setSearch(input);         
  setCategory("");          
  setInput("");             
};

  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary" style={{position : 'fixed'  , zIndex : '999' , width : '100%'}}>
  <div className="container-fluid">
    <NavLink className="navbar-brand fs-3 fw-bold" to="/">Movie<span style={{fontStyle : 'italic'}}>Hub</span></NavLink>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <NavLink  className={({ isActive }) => "nav-link" + (isActive ? " acto" : "")} aria-current="page" to="/trending" onClick={() => setCategory('trending') }>Trending</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className={({ isActive }) => "nav-link" + (isActive ? " acto" : "")}to="/popular" onClick={() => setCategory('popular')}>Popular</NavLink>
        </li>
         <li className="nav-item">
          <NavLink className={({ isActive }) => "nav-link" + (isActive ? " acto" : "")}to="/upcoming" onClick={() => setCategory('upcoming')}>Upcoming</NavLink>
        </li>
         <li className="nav-item">
          <NavLink className={({ isActive }) => "nav-link" + (isActive ? " acto" : "")} to="/top_rated" onClick={() => setCategory('top_rated')}>Top Rated</NavLink>
        </li>
         <li className="nav-item">
          <NavLink className={({ isActive }) => "nav-link" + (isActive ? " acto" : "")} to="/now_playing" onClick={() => setCategory('now_playing')}>Now Playing</NavLink>
        </li>
        
       
      </ul>
      <form className="d-flex" role="search" onSubmit={hadleChange}>
        <input className="form-control me-2" type="search" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-success" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
    </div>
  )
}

export default Navbar
