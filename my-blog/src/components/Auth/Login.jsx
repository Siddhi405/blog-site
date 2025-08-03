import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';
import './Login.css';

const login =() =>{
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin= async(e) =>{
    e.preventDefault();

  try{
    const response = await axios.post('http://localhost:8080/api/auth/login',{
      email, 
      password
    });
    console.log("Login Successful", response.data);

    localStorage.setItem('user', JSON.stringify(response.data));

    alert("Login Successful");
    navigate("/");
  }catch(error){
    console.log("Login Failed: ", error);
    if(error.response && error.response.status=== 401){
      alert("Invalid credentials. Please try again");
    } else{
      alert("An error occured durinng login");
    }
  }
};

return(
  <div className='auth-container'>
    <div className='auth-card'>
      <h2 className='auth-title'>Login</h2>
      <form className='auth-form' onSubmit={handleLogin}>
        <div className='form-group'>
          <label htmlFor='email'>Email</label>
          <input type='email' 
          id='email' 
          value={email} onChange={(e)=>setEmail(e.target.value)} 
          required></input>
        </div>
        <div className='form-group'>
          <label htmlFor='password'>Password</label>
          <input type='password' id='password' value={password}
          onChange={(e) =>setPassword(e.target.value)}
          required></input>
        </div>
        <button type='submit' className='auth-button'>Login</button>
      </form>
      <p className='auth-link'>
        Don't have an account? <Link to="/register">Register</Link>
      </p>
    </div>
  </div>
)
};

export default login;