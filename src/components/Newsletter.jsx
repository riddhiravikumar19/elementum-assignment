export default function Newsletter() {
    const offers = [
      ["Office of multiple interest content", "Collaborative & partnership"],
      ["The hanger US Air force digital experimental", "We talk about our weight"],
      ["Delta faucet content, social, digital", "Piloting digital confidence"],
    ]
  
    return (
      <section id="services" className="relative bg-[#fbfbf9] px-6 py-24 overflow-hidden">
        <div className="max-w-[980px] mx-auto reveal-up">
          <div className="flex justify-between items-start mb-16">
            <h2 className="text-[58px] leading-[0.9] tracking-[-3px] font-light">
              What we <span className="bg-[#dceccb] rounded-full px-3">can</span>
              <br />
              offer you!
            </h2>
  
            <svg className="w-[330px] h-[160px]" viewBox="0 0 330 160" fill="none">
              <path
                d="M10 120 C80 -10 170 180 320 40"
                stroke="#ff6f78"
                strokeWidth="3"
                fill="none"
              />
              <path
                d="M10 126 C80 -4 170 186 320 46"
                stroke="#111"
                strokeOpacity="0.15"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </div>
  
          <div className="border-t border-gray-300">
            {offers.map((item, index) => (
              <div
                key={index}
                className="
                grid
                grid-cols-[220px_1fr_40px]
                items-center
                border-b
                border-gray-300
                py-7
                hover:translate-x-2
                hover:bg-[#f4f8ef]
                transition
                duration-300
                cursor-pointer
                "
              >
                <p className="text-[12px] leading-4 text-gray-700">
                  {item[0]}
                </p>
  
                <h3 className="text-[32px] tracking-[-1px] font-light">
                  {item[1]}
                </h3>
  
                <span className="text-3xl">→</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }