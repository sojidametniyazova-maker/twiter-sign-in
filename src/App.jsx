import Signup from './components/signup/sign'
import Login from './components/asdasd/login'
import Login2 from './components/login2/login2'
import { Route, Routes } from 'react-router-dom'

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/login2" element={<Login2 />} />
      </Routes>
    </div>
  )
}

export default App