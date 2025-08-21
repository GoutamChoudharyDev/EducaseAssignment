import { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const SignupScreen = () => {
  // useStates for input
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [isAgency, setIsAgency] = useState('yes');

  const navigate = useNavigate();

  // Handle Signup function
  const handleSignUP = () => {
    if (!fullName || !phoneNumber || !email || !password || !companyName) {
      console.log("fill all fields")
    } else {
      navigate('/login');
    }
  }

  // Handle submit function
  const handleSubmit = (e) => {
    e.preventDefault();
  }

  return (
    <div className='flex items-center justify-center text-[#F7F8F9]'>
      <div className='w-[375px] h-[812px] px-6 bg-[#F7F8F9] border'>
        {/* Heading */}
        <h1 className='text-2xl w-[188px] mt-[40px] font-medium font-rubik text-[#1D2226] mb-6'>Create your PopX account</h1>

        {/* form */}
        <form
          onSubmit={handleSubmit}
          className='w-full max-w-sm mx-auto bg-[#F7F8F9]'
        >
          {/* Full Name Field */}
          <div className='relative mb-6'>
            <label className='absolute -top-2 left-2 px-2 text-[#6C25FF] text-[13px] bg-[#F7F8F9]'>Full Name<span className='text-[#DD4A3D]'>*</span> </label>
            <input
              className='border rounded-md w-full bg-[#F7F8F9] py-2 px-4 border-[#CBCBCB] text-[#1D2226] focus:outline-none'
              type='text'
              placeholder='Enter full Name'
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          {/* Phone number Field */}
          <div className='relative mb-6'>
            <label className='absolute -top-2 left-2 px-2 text-[#6C25FF] text-[13px] bg-[#F7F8F9]'>Phone number<span className='text-[#DD4A3D]'>*</span> </label>
            <input
              className='border rounded-md w-full bg-[#F7F8F9] py-2 px-4 border-[#CBCBCB] text-[#1D2226] focus:outline-none'
              type='number'
              placeholder='Enter phone number'
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              required
            />
          </div>

          {/* Email Field */}
          <div className='relative mb-6'>
            <label className='absolute -top-2 left-2 px-2 text-[#6C25FF] text-[13px] bg-[#F7F8F9]'>Email address<span className='text-[#DD4A3D]'>*</span> </label>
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
          <div className='relative mb-6'>
            <label className='absolute -top-2 left-2 px-2 text-[#6C25FF] text-[13px] bg-[#F7F8F9]'>Password<span className='text-[#DD4A3D]'>*</span> </label>
            <input
              className='border rounded-md w-full bg-[#F7F8F9] py-2 px-4 border-[#CBCBCB] text-[#1D2226] focus:outline-none'
              type='password'
              placeholder='Enter password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Company name Field */}
          <div className='relative mb-6'>
            <label className='absolute -top-2 left-2 px-2 text-[#6C25FF] text-[13px] bg-[#F7F8F9]'>Company name<span className='text-[#DD4A3D]'>*</span></label>
            <input
              className='border rounded-md w-full bg-[#F7F8F9] py-2 px-4 border-[#CBCBCB] text-[#1D2226] focus:outline-none'
              type='text'
              placeholder='Enter company name'
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              required
            />
          </div>

          {/* Create Radio Button */}
          <div className='mb-6'>
            <label className='text-[#1D2226] text-[13px] block mb-2'>
              Are you an Agency?<span className='text-[#DD4A3D]'>*</span>
            </label>
            <div className='flex items-center gap-6'>
              {/* Yes Option */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="agency"
                  value="yes"
                  checked={isAgency === "yes"}
                  onChange={() => setIsAgency("yes")}
                  className='w-5 h-5 accent-[#6C25FF]'
                />
                <span className='text-[#1D2226] text-[14px]'>Yes</span>
              </label>

              {/* No Option */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="agency"
                  value="no"
                  checked={isAgency === "no"}
                  onChange={() => setIsAgency("no")}
                  className='w-5 h-5 accent-[#6C25FF]'
                />
                <span className='text-[#1D2226] text-[14px]'>No</span>
              </label>
            </div>
          </div>

          {/* Create Account Button */}
          <button
            className='border rounded-md w-full bg-[#6C25FF] text-[16px] text-[#FFFFFF] py-2 text-center font-medium mt-52'
            onClick={handleSignUP}
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  )
}

export default SignupScreen
