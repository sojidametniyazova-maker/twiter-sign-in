import React from 'react'
import logo2 from '../../assets/logo2.svg'
import { Link } from 'react-router-dom'
import './login.css'

function Login() {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh'
    }}>
      <div style={{ display: 'flex', justifyContent: 'flex-start', flexDirection: 'column', alignItems: 'flex-start' }}>
        <div>
          <img style={{ width: 61, height: 52, display: 'block' }} src={logo2} alt="" />
        </div>
        <h1>Log in to Twitter</h1>
        <input type="text" placeholder='Phone number, email address' />
        <input type="password" placeholder='Password' />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <button style={{
            width:553,
            height:76,
            backgroundColor:'#1DA1F2',
            color:'white',
            borderRadius:76,
            border:'none'
          }}>Log in</button>
        <h2 style={{ textDecoration: 'none', color: '#1DA1F2' }}><Link to='/'>Sign up to Twitter</Link></h2>
      </div>
    </div>
    </div >
  )
}

export default Login