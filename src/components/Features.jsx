export default function Features() {
    return (
      <section id="studio" className="relative bg-[#fbfbf9] px-6 py-10 overflow-hidden">
        <div className="max-w-[980px] mx-auto relative min-h-[780px]">
  
          {/* soft pink glow */}
          <div className="absolute left-[38%] top-[70px] w-[220px] h-[220px] bg-pink-200 rounded-full blur-[70px] opacity-70" />
  
          {/* first text */}
          <div className="absolute left-0 top-[110px] max-w-[360px] z-20 animate-fade-up">
            <h2 className="text-[32px] md:text-[36px] leading-[0.95] tracking-[-2px] font-light">
              Tomorrow should
              <br />
              be better than <span className="bg-[#dceccb] rounded-full px-2">today</span>
            </h2>
  
            <p className="mt-5 text-[11px] leading-5 text-gray-600 max-w-[320px]">
              We are a team of strategists, designers communicators, researchers.
              Together, we believe that progress only happens when you refuse
              to play things safe.
            </p>
  
            <button className="mt-5 text-[11px] flex items-center gap-8 hover:gap-10 transition-all duration-300">
              Read more <span className="w-24 h-[1px] bg-black inline-block"></span>
            </button>
          </div>
  
          {/* top circular image */}
          <div className="absolute right-[80px] top-[75px] z-20">
            <div className="absolute right-[-20px] top-[20px] w-[95px] h-[95px] bg-[#ff7078] rotate-12 -z-10"></div>
  
            <img
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=800&q=80"
              alt=""
              className="w-[300px] h-[300px] rounded-full object-cover hover:scale-105 transition duration-500"
            />
          </div>
  
          {/* connecting curved red/gray line */}
          <svg
            className="absolute left-[250px] top-[330px] w-[760px] h-[260px] z-10"
            viewBox="0 0 760 260"
            fill="none"
          >
            <path
              d="M20 170 C155 25 300 245 430 110 C530 5 620 60 750 15"
              stroke="#ff7d8d"
              strokeWidth="3"
              fill="none"
              className="animate-line-draw"
            />
            <path
              d="M20 177 C155 32 300 252 430 117 C530 12 620 67 750 22"
              stroke="#111"
              strokeOpacity="0.18"
              strokeWidth="2"
              fill="none"
              className="animate-line-draw"
            />
          </svg>
  
          {/* bottom circular image */}
          <div className="absolute left-[40px] bottom-[90px] z-20">
            <div className="absolute left-[-25px] top-[20px] w-[85px] h-[105px] bg-[#ff7078] rotate-6 -z-10"></div>
            <div className="absolute right-[-40px] bottom-[-25px] w-[95px] h-[95px] bg-[#ff7078] rotate-0 -z-10"></div>
  
            <img
              src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80"
              alt=""
              className="w-[330px] h-[250px] rounded-[50%] object-cover hover:scale-105 transition duration-500"
            />
          </div>
  
          {/* second text */}
          <div className="absolute right-[0px] bottom-[135px] max-w-[390px] z-20 animate-fade-up">
            <h2 className="text-[34px] md:text-[38px] leading-[0.95] tracking-[-2px] font-light">
              See how we can
              <br />
              help you <span className="bg-[#dceccb] rounded-full px-2">progress</span>
            </h2>
  
            <p className="mt-5 text-[11px] leading-5 text-gray-600 max-w-[340px]">
              We add a layer of fearless insights and action that allows change
              makers to accelerate their progress in areas such as brand, design
              digital, comms and social research.
            </p>
  
            <button className="mt-5 text-[11px] flex items-center gap-8 hover:gap-10 transition-all duration-300">
              Read more <span className="w-24 h-[1px] bg-black inline-block"></span>
            </button>
          </div>
  
        </div>
      </section>
    )
  }