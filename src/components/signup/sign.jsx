import './sign.css'
import img from '../../assets/twit.svg'
import logo from '../../assets/logo.svg'
import { Link } from 'react-router-dom'

function Sign() {
    return (
        <div>
            <div style={{ display: 'flex', justifyContent:'space-between', width:'759px', height:'100%'}}>
                <div>
                    <img className='twitimg' src={img} alt="" />
                </div>

                <div style={{marginLeft:100, marginTop:200}}>
                    <img src={logo} alt="" />
                    <h1>Happening now</h1>
                    <h2>Join Twitter today</h2>
                    <button>Sign up with Google</button>
                    <button>Sign up with Apple</button>
                    <button><Link to='/login2'>Sign up with phone or email</Link></button>

                    <p style={{width:'373px'}}>By singing up you agree to the <a href="">Terms of Service</a> and <a href="">Privacy Policy</a>, including <a href="">Cookie Usa.</a></p>
                    <p>Already have an account? <Link to='/login'>Log in</Link>  </p>
                </div>
            </div>
        </div>
    )
}

export default Sign