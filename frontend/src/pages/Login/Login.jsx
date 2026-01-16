import React, { useContext,useState} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';
import { AuthContext } from '../../context/authContext';
import { ToastContainer, toast } from 'react-toastify';


const Login = () => {

  const notify = (msg) => toast(msg);

  const navigate=useNavigate();
  let {login}=useContext(AuthContext);

  const [inputs,setInputs]=useState({
    UserName:"",
    UserPassword:""
  })

  const handleChange = (e) => {
    setInputs((prev) => (
      { ...prev, [e.target.name]: e.target.value }
    ))
   
  }
  const handleLogin=async(e)=>{
   e.preventDefault();
    try{
      await login(inputs);
      navigate('/')
    }catch(err){
      console.log(err);
      notify("Invalid Credentials.Please Try Again")
    }
   
  }
  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="logo">facebook</h1>
        <h2 className="login-title">Log in to Facebook</h2>
        <form className="login-form">
          <input
            type="text"
            placeholder="UserName"
            className="input-field"
            onChange={handleChange}
            name='UserName'
            value={inputs.UserName}
          />
          <input
            type="password"
            placeholder="Password"
            className="input-field"
            onChange={handleChange}
            name='UserPassword'
            value={inputs.UserPassword}
          />
          <button type="submit" className="login-btn" onClick={handleLogin}>
            Log in
          </button>
          <a href="/adminLogin" className="forgot-link">
           Login as Admin
          </a>
          <span>
            <Link to='/register' style={{textDecoration:"none"}}>Sign up for Facebook</Link>
            
          </span>
        </form>
      </div>
      <ToastContainer/>
    </div>
  );
};

export default Login;