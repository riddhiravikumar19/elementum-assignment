export default function Navbar() {
    return (
        <nav className="w-full flex justify-between items-center px-10 md:px-20 py-6 bg-[#fbfbf9] animate-nav-drop">
        <h1 className="text-[18px] font-medium tracking-[-0.5px]">
          Elementum
        </h1>
  
        <div className="hidden md:flex gap-10 text-[12px] font-normal">
          <a href="#" className="hover:text-pink-500 transition duration-300">
            Home
          </a>
  
          <a href="#studio" className="hover:text-pink-500 transition duration-300">
            Studio
          </a>
  
          <a href="#services" className="hover:text-pink-500 transition duration-300">
            Services
          </a>
  
          <a href="#contact" className="hover:text-pink-500 transition duration-300">
            Contact
          </a>
  
          <a href="#faqs" className="hover:text-pink-500 transition duration-300">
            FAQs
          </a>
        </div>
  
        <button className="text-2xl leading-none hover:text-pink-500 transition duration-300">
          ☰
        </button>
      </nav>
    )
  }