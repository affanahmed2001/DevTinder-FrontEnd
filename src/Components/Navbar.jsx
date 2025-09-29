import axios from 'axios';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { BaseURL } from '../Utils/BaseURL';
import { Link, useNavigate } from 'react-router-dom';
import { removeUser } from '../Utils/useSlice';

const Navbar = () => {
const user=useSelector(((store)=>store.user));
const navigate=useNavigate;
// console.log(user);

const logoutClick=async ()=>{
  try {
    const res = await axios.post(`${BaseURL}/logout`);
    
  } catch (err) {
    console.error(err);
  }
}
 
  
  return (
    <div className="navbar bg-base-300 shadow-sm">
        <div className="flex-1">
          <Link to="/" className="btn btn-ghost text-xl ">DevTinder</Link>
        </div> 
          <div className="flex gap-2">
            {user && (<div className="dropdown dropdown-end mx-5 flex ">
            <p className='px-3 py-2'>Welcome, {user.firstName}</p>
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full">
                <img
                  alt="Load" src={user.photourl} />
              </div>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
              <li>
                <Link to="/profile" className="justify-between">
                  Profile
                  <span className="badge">New</span>
                </Link>
              </li>
              <li><a>Settings</a></li>
              <li><a onClick={logoutClick}>Logout</a></li>
            </ul>
          </div>)} 
        </div>
      </div>
  )
}

export default Navbar