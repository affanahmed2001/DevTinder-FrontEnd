import React, { useEffect } from 'react'
import Navbar from './Navbar'
import { Outlet, useNavigate } from 'react-router-dom'
import Footer from './Footer'
import { BaseURL } from '../Utils/BaseURL'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { addUser } from '../Utils/useSlice'

const Body = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const userData=useSelector((store)=>store.user)


    const fetchUser = async () => {
        const api = BaseURL + "/profile/view"
        if(userData) return;
        try {
            const res = await axios.get(api, {
                withCredentials: true
            });
            // console.log(res.data);

            dispatch(addUser(res.data));
        } catch (err) {
            if (err.status === 401) {
                navigate("/login");
            }
            console.error(err);
        }
    }

    useEffect(() => {
        fetchUser();
    }, []);



    return (
        <>
            <Navbar />
            <Outlet />
            <Footer />
        </>
    )
}

export default Body