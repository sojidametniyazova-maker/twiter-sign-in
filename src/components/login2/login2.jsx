import React from 'react'
import logo from '../../assets/logo.svg'
import './login2.css'

function login2() {
    return (
        <div style={{
            display:'flex',
            flexDirection:'column',
            alignItems:'center',
            justifyContent:'center'
        }}>
            <div>
                <img src={logo} alt="" />
                <h1>Create an account</h1>
                <input type="text" placeholder='Name'/>
                <input type="number" placeholder='Phone number'/>
                <input type="email" placeholder='Email'/>
                <input type="date" placeholder='Date of birth'/>
            </div>
        </div>
    )
}

export default login2