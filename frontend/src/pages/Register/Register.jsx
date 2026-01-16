import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios'
import './Register.css';

const Register = () => {
  
 const navigate=useNavigate();
  const notify = (msg) => toast(msg);
  
  let [inputs, setInputs] = useState({
    userName: '',
    userEmail: '',
    userPhoneNo: '',
    userPassword: '',
    userDOB: '',
    gender: '',
  })

  const handleChange = (e) => {
    setInputs((prev) => (
      { ...prev, [e.target.name]: e.target.value }
    ))
   
  }

  const handleSubmit=async(e)=>{
    e.preventDefault();

    try{
     await axios.post("http://localhost:4000/api/auth/register",inputs);
     notify("User Registered Successfully");
     
     setInputs({
      userName: '',
      userEmail: '',
      userPhoneNo: '',
      userPassword: '',
      userDOB: '',
      gender: '',
     })
     
     navigate('/login')
    }catch(err){
     notify("User Registered failed.Try Again");
     console.log(err)

     setInputs({
      userName: '',
      userEmail: '',
      userPhoneNo: '',
      userPassword: '',
      userDOB: '',
      gender: '',
     })
    }
    

  }
  return (
    <div className="signup-container">
      <div className="signup-box">
        <h1 className="logo">facebook</h1>
        <h2 className="signup-title">Create a new account</h2>
        <form className="signup-form" onSubmit={handleSubmit} >
          <input type="text" placeholder="Username" className="input-field" name='userName' onChange={handleChange}
          value={inputs.userName} 
          required/>
          <input type="email" placeholder="Email" className="input-field" name='userEmail' onChange={handleChange} value={inputs.userEmailemail} 
          required/>
          <input type="text" placeholder="Phone no" className="input-field" name='userPhoneNo' onChange={handleChange} value={inputs.userPhoneNo}  
          required/>
          <input type="password" placeholder="password" className="input-field" name='userPassword' onChange={handleChange} value={inputs.userPassword} 
          required/>
          <input type="date" placeholder="Date Of Birth" className="input-field" name='userDOB' onChange={handleChange} value={inputs.userDOB}
          required/>
          <select
            className="input-field"
            name="gender"
            onChange={handleChange}
            value={inputs.gender}
          >
            <option value="">Select Gender</option>
            <option value="M">Male</option>
            <option value="F">Female</option>
          </select>
          <button type="submit" className="signup-btn" >
            Sign Up
          </button>
        </form>
        <span>
            <Link to='/login' style={{textDecoration:"none"}}>Login for Facebook</Link>
            
          </span>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Register;
