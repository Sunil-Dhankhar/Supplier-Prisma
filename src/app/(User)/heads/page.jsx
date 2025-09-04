export default function FormHeader() {
  return (
    <header className="bg-gradient-to-br from-blue-100 via-blue-900 to-teal-200 relative">
      <div className="max-w-7xl mx-auto px-4 py-14 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between text-white -mt-10 md:mt-0">
        {/* Text Section */}
        <div className="md:w-1/2 text-center md:text-left">
          {/* <div className="mb-1 "> 
            <img src="/images/3d-link-logo-brand-design-png-image-12-removebg-preview.png" alt="Join Us" className="w-25 h-25 md:w-1/2 md:h-1-2 mx-auto mb-1 rounded-full shadow-2xl" /> 
          </div> */}
          <h3 className="text-2xl font-bold ml-6 mb-4 hidden md:block">
            Join Us Today
          </h3>

          <p className="w-full text-lg ml-8 mb-8 hidden md:block">
            Start Enjoying our Awesome Services.
          </p>

        </div>

        {/* Image Section */}
        <div className="md:w-1/2 text-center " style={{ marginTop: '-20px' }}>
          {/* Online Image */}
          <img
            src="/images/register.png" // Replace with your own image
            alt="User registration"
            className="w-15 h-15 md:w-15 md:h-15 mx-auto mb-2 rounded-full shadow-lg"
          />

          <h1 className="text-xl md:text-xl font-bold">Create Your Account</h1>
          <p className="text-sm md:text-base mt-2">Join us and start your journey!</p>
        </div>
      </div>

      {/* Bottom Curve using SVG */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg
          className="relative block w-full h-[50px]"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1200 300"
        >
          <path
            d="M1200 0L0 100 0 0 400 0z"
            fill="#3ca6b4ff"
          ></path>
        </svg>
      </div>
    </header>
  );
}
