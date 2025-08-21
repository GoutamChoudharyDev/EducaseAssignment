import { useNavigate } from "react-router-dom"

const LandingScreen = () => {
  // navigate for redirect at another page
  let navigate = useNavigate();

  return (
    <div className="flex items-center justify-center h-screen text-[#F7F8F9]">
      <div className="w-[375px] h-[812px] px-6 bg-[#F7F8F9] border">
        {/* Heading */}
        <h1 className="text-2xl font-medium mt-[549px] text-[#1D2226] mb-2">
          Welcome to PopX
        </h1>
        <p className="text-[#8C8C8C] text-[18px] text-base mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        {/*Signup button */}
        <button
          onClick={() => navigate('/signup')}
          className="w-full py-3 mb-3 rounded-lg bg-[#6C25FF] text-[#FFFFFF] font-medium text-base"
        >
          Create Account
        </button>

        {/*login button */}
        <button
          onClick={() => navigate('/login')}
          className="w-full py-3 rounded-lg bg-[#6C25FF4B] text-[#1D2226] font-medium text-base"
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  )
}

export default LandingScreen
