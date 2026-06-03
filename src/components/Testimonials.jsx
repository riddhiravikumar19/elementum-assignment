export default function Testimonials() {
    const avatars = [
      "https://randomuser.me/api/portraits/men/32.jpg",
      "https://randomuser.me/api/portraits/women/44.jpg",
      "https://randomuser.me/api/portraits/men/54.jpg",
      "https://randomuser.me/api/portraits/women/65.jpg",
      "https://randomuser.me/api/portraits/men/76.jpg",
      "https://randomuser.me/api/portraits/men/12.jpg",
    ]
  
    return (
      <section className="relative bg-[#fbfbf9] px-6 py-24 overflow-hidden">
       <div className="max-w-[980px] mx-auto relative min-h-[430px] reveal-up">
          <h2 className="text-center text-[34px] leading-[0.95] tracking-[-2px] font-light">
            <span className="bg-[#dceccb] rounded-full px-3">What</span> our customer
            <br />
            says <span className="underline decoration-[#d8ae35] decoration-[4px] underline-offset-4">About Us</span>
          </h2>
  
          <img src={avatars[0]} className="absolute left-[0%] top-[40px] w-14 h-14 rounded-full object-cover" />
          <img src={avatars[1]} className="absolute left-[8%] top-[210px] w-24 h-24 rounded-full object-cover" />
          <img src={avatars[2]} className="absolute left-[-5%] top-[290px] w-12 h-12 rounded-full object-cover" />
          <img src={avatars[3]} className="absolute right-[0%] top-[40px] w-16 h-16 rounded-full object-cover" />
          <img src={avatars[4]} className="absolute right-[10%] top-[165px] w-12 h-12 rounded-full object-cover" />
          <img src={avatars[5]} className="absolute right-[-3%] top-[250px] w-28 h-28 rounded-full object-cover" />
  
          <div className="absolute left-1/2 top-[150px] -translate-x-1/2 w-[430px] bg-[#eef8ef] rounded-[30px] px-10 py-9 text-center">
            <p className="text-[13px] leading-6 text-gray-700">
              ❝ Elementum delivered the site with the timeline as they requested.
              In the end, the client found a 50% increase in traffic within days
              since its launch. They also had an impressive ability to use technologies
              that the company hasn't used, which have also proved to be easy to use
              and reliable ❞
            </p>
          </div>
        </div>
      </section>
    )
  }