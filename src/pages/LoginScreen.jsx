import { useState } from "react";
import { useNavigate } from "react-router-dom";
const LoginScreen = () => {
  // useStates for input
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  // Handle submit function
  const handleSubmit = (e) => {
    e.preventDefault();
  }

  // Handle login function
  const handleLogin = () => {
    if (!email || !password) {
      console.log("both fields are required!");
    } else{
      navigate('/profile')
    }
  }

  return (
    <div className='flex items-center justify-center text-[#F7F8F9]'>
      <div className='w-[375px] h-[812px] px-6 bg-[#F7F8F9] border'>
        {/* Heading */}
        <h1 className='text-2xl w-[188px] mt-[40px] font-medium font-rubik text-[#1D2226] mb-2'>Signin to your PopX account</h1>
        <p className='text-lg text-[#1D2226] opacity-[60%] font-regular mb-6 font-rubik'>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>

        {/* form */}
        <form
          onSubmit={handleSubmit}
          className='w-full max-w-sm mx-auto bg-[#F7F8F9]'
        >
          {/* Email Field */}
          <div className='relative mb-4'>
            <label className='absolute -top-2 left-2 px-2 text-[#6C25FF] text-[13px] bg-[#F7F8F9]'>Email Address</label>
            <input
              className='border rounded-md w-full bg-[#F7F8F9] py-2 px-4 border-[#CBCBCB] text-[#1D2226] focus:outline-none'
              type='email'
              placeholder='Enter email address'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password Field */}
          <div className='relative mb-4'>
            <label className='absolute -top-2 left-2 px-2 text-[#6C25FF] text-[13px] bg-[#F7F8F9]'>Password</label>
            <input
              className='border rounded-md w-full bg-[#F7F8F9] py-2 px-4 border-[#CBCBCB] text-[#1D2226] text-opacity-[60%] focus:outline-none'
              type='password'
              placeholder='Enter password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Login Button */}
          <button
            className='border rounded-md w-full bg-[#CBCBCB] text-[16px] py-2 text-center font-medium'
            onClick={handleLogin}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default LoginScreen
