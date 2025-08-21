import profileImg from '../assets/Ellipse 114.png'
import cameraImg from '../assets/Group 1585.svg'

const Profile = () => {
  return (
    <div className='flex items-center justify-center text-[#F7F8F9]'>
      <div className='w-[375px] h-[812px] bg-[#F7F8F9] border'>
        {/* Header */}
        <header className='bg-white w-full h-[68px] flex items-center border'>
          <h1 className='text-[#1D2226] text-[18px] font-regular px-3'>Account Settings</h1>
        </header>

        {/* Hero Section*/}
          <section className='p-3 py-8'>
          <div className="flex items-start gap-4">
            
            {/* Profile Image */}
            <div className="relative w-[76px] h-[76px]">
              <img
                className="w-[76px] h-[76px] rounded-full object-cover"
                src={profileImg}
                alt="profileImg"
              />
              {/* Camera Button */}
              <span className="absolute bottom-0 right-0 bg-[#6C25FF] w-5 h-5 rounded-full">
                <img className="w-5 h-5" src={cameraImg} alt="cameraSvg" />
              </span>
            </div>

            {/* User Info */}
            <div>
              <h3 className="text-[15px] font-medium text-[#1D2226]">
                Marry Doe
              </h3>
              <p className="text-[14px] font-medium text-[#1D2226] opacity-70">
                Marry@Gmail.Com
              </p>
            </div>
          </div>

          {/* Bio */}
          <p className="mt-4 text-[14px] font-regular text-[#1D2226] opacity-70">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
            Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
            Erat, Sed Diam
          </p>
        </section>
      </div>
    </div>
  )
}

export default Profile
