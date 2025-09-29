import React, { useState } from 'react'
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { addUser } from '../Utils/useSlice';
import { useNavigate } from 'react-router-dom';
import { BaseURL } from '../Utils/BaseURL';

const Login = () => {
  const [email, setEmail] = useState("affan@gmail.com");
  const [password, setPassword] = useState("Affan@123");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const loginClick = async () => {
    try {
      const res = await axios.post(BaseURL + "/login",
        {
          email,
          password,
        },
        { withCredentials: true }
      )
      // console.log(res.data);
      dispatch(addUser(res.data.user));
      return navigate("/");  
    } catch (error) {
      console.log(error);

    }
  }



  const emailChange = (e) => {
    setEmail(e.target.value);
  }

  const passwordChange = (e) => {
    setPassword(e.target.value);
  }


  return (
    <div className="flex justify-center items-center my-10">
      <div className="card card-border bg-base-300 w-96">
        <div className="card-body">
          <h2 className="card-title justify-center">Logins</h2>
          <div className="Email">
            <label className="input validator my-2">
              <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </g>
              </svg>
              <input type="email"
                value={email}
                placeholder="mail@gmail.com"
                onChange={emailChange}
                required />
            </label>
          </div>
          <div className="pass">
            <label className="input validator my-2">
              <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"
                  ></path>
                  <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
                </g>
              </svg>
              <input
                type="password"
                value={password}
                onChange={passwordChange}
                required
                placeholder="Password"
                pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
              />
            </label>
          </div>
          <div className="card-actions my-2 justify-center">
            <button className="btn btn-primary" onClick={loginClick}>Login</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login