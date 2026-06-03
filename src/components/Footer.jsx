export default function Footer() {
    return (
      <footer id="contact" className="relative bg-[#dff2df] pt-24 pb-12 overflow-hidden">
        {/* top red curves */}
        <svg
          className="absolute top-0 left-[38%] w-[160px] h-[90px]"
          viewBox="0 0 160 90"
          fill="none"
        >
          <path
            d="M30 0 C20 35 5 42 0 55"
            stroke="#ff7d8d"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M75 0 C58 38 38 45 32 62"
            stroke="#ff7d8d"
            strokeWidth="2"
            fill="none"
          />
        </svg>
  
        {/* purple footer semi shape */}
        <div className="absolute right-[105px] top-[120px] w-[75px] h-[120px] bg-[#8d49f7] rounded-[90%_20%_90%_30%] rotate-[25deg]" />
  
        <div className="max-w-[980px] mx-auto px-6 text-center reveal-up">
          <h2 className="text-[52px] md:text-[64px] leading-[0.9] tracking-[-3px] font-light">
            Subscribe to
            <br />
            our newsletter
          </h2>
  
          <p className="mt-5 text-[11px] text-gray-600">
            To make your stay special and even more memorable
          </p>
  
          <button className="mt-6 bg-black text-white text-[11px] px-7 py-3 rounded-full hover:scale-105 transition duration-300">
            Subscribe Now
          </button>
  
          <div className="mt-20 border-t border-gray-400 pt-12 grid grid-cols-2 md:grid-cols-4 gap-10 text-left">
            <div>
              <h3 className="text-[14px] mb-5">Company</h3>
              <ul className="space-y-3 text-[11px] text-gray-700">
                <li>Home</li>
                <li>Studio</li>
                <li>Service</li>
                <li>Blog</li>
              </ul>
            </div>
  
            <div>
              <h3 className="text-[14px] mb-5">Terms & Policies</h3>
              <ul className="space-y-3 text-[11px] text-gray-700">
                <li>Privacy Policy</li>
                <li>Terms & Conditions</li>
                <li>Explore</li>
                <li>Accessibility</li>
              </ul>
            </div>
  
            <div>
              <h3 className="text-[14px] mb-5">Follow Us</h3>
              <ul className="space-y-3 text-[11px] text-gray-700">
                <li>Instagram</li>
                <li>LinkedIn</li>
                <li>Youtube</li>
                <li>Twitter</li>
              </ul>
            </div>
  
            <div>
              <h3 className="text-[14px] mb-5">Terms & Policies</h3>
              <ul className="space-y-3 text-[11px] text-gray-700">
                <li>149B Fulton st, STE</li>
                <li>2D Chicago, IL 63867.</li>
                <li>0123 456789000</li>
                <li>info@elementum.com</li>
              </ul>
            </div>
          </div>
  
          <p className="mt-16 text-[10px] text-gray-600">
            ©2023 Elementum. All rights reserved
          </p>
        </div>
      </footer>
    )
  }