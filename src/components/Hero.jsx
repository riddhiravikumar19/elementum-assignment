export default function Hero() {
    const faces = [
      {
        img: "https://randomuser.me/api/portraits/men/75.jpg",
        className: "left-[0%] top-[95px] w-[72px] h-[72px]",
      },
      {
        img: "https://randomuser.me/api/portraits/men/22.jpg",
        className: "left-[9%] top-[88px] w-[74px] h-[74px]",
      },
      {
        img: "https://randomuser.me/api/portraits/women/32.jpg",
        className: "left-[31%] top-[0px] w-[92px] h-[92px]",
      },
      {
        img: "https://randomuser.me/api/portraits/men/45.jpg",
        className: "left-[42%] top-[105px] w-[78px] h-[78px]",
      },
      {
        img: "https://randomuser.me/api/portraits/men/11.jpg",
        className: "left-[57%] top-[42px] w-[84px] h-[84px]",
      },
      {
        img: "https://randomuser.me/api/portraits/women/18.jpg",
        className: "left-[68%] top-[70px] w-[76px] h-[76px]",
      },
      {
        img: "https://randomuser.me/api/portraits/men/81.jpg",
        className: "right-[0%] top-[70px] w-[88px] h-[88px]",
      },
    ]
  
    return (
      <section className="relative bg-[#fbfbf9] overflow-hidden min-h-[690px]">
        {/* left 3-like red and black curve */}
        <svg
          className="absolute left-[-72px] top-[165px] w-[145px] h-[270px]"
          viewBox="0 0 150 270"
          fill="none"
        >
          <path
            d="M85 15 C145 35 145 78 82 102 C25 124 25 165 85 188 C145 210 145 245 82 260"
            stroke="#111"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M58 22 C112 42 112 78 55 100 C0 122 0 160 58 183 C112 205 112 235 55 252"
            stroke="#ff7d8d"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
  
        {/* purple semi-oval with floating animation */}
        <div className="absolute right-[85px] top-[175px] w-[62px] h-[95px] bg-[#8d49f7] rounded-[90%_20%_90%_30%] animate-soft-float" />
  
        <div className="max-w-[980px] mx-auto px-6 pt-14 text-center">
          <h1 className="relative z-10 text-[54px] md:text-[70px] lg:text-[76px] leading-[0.92] font-light tracking-[-3px] animate-fade-up">
            The{" "}
            <span className="relative inline-block">
              thinkers
              <span className="absolute left-0 bottom-[6px] w-full h-[6px] bg-[#d8ae35] -z-10 rounded-full rotate-[-1deg]" />
              <span className="absolute left-2 bottom-[-2px] w-[94%] h-[3px] bg-[#d8ae35] rounded-full rotate-[1deg]" />
            </span>{" "}
            and
            <br />
  
            doers were{" "}
            <span className="relative inline-block">
              changing
              <span className="absolute right-[-4px] top-[52%] -translate-y-1/2 w-[54%] h-[38px] bg-[#f4a6df] -z-10 rounded-full opacity-85" />
            </span>
            <br />
  
            the{" "}
            <span className="relative inline-block px-2">
              status
              <span className="absolute left-[-8px] right-[-8px] top-[7px] bottom-[5px] bg-[#dceccb] rounded-[999px] -z-10 rotate-[-2deg]" />
            </span>{" "}
            Quo with
          </h1>
  
          <p className="mt-6 text-[11px] leading-[17px] text-gray-600 max-w-[470px] mx-auto animate-fade-up">
            We are a team of strategists, designers communicators, researchers. Together,
            <br />
            we believe that progress only happens when you refuse to play things safe.
          </p>
  
          <div className="relative h-[205px] mt-5">
            {faces.map((face, index) => (
              <img
                key={index}
                src={face.img}
                alt=""
                style={{ animationDelay: `${index * 0.25}s` }}
                className={`absolute rounded-full object-cover animate-avatar-float ${face.className}`}
              />
            ))}
          </div>
        </div>
      </section>
    )
  }