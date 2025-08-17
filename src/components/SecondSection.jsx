import phone1 from "../assets/phone.png";
import phone2 from "../assets/phone2.png";
import device1 from "../assets/img1-DhyywYMM.webp";
import device2 from "../assets/img2-BhB2hZyv.webp";
import icon1 from "../assets/img3-tgkpy2u1.webp";
import icon2 from "../assets/img4-BTDo-Vwo.webp";

const phones = [
  { img: phone1, alt: "App dark mode" },
  { img: phone2, alt: "App light mode" },
];

const leftCards = [
  { img: device1, alt: "Smart Speaker 1" },
  { img: device2, alt: "Smart Speaker 2" },
  { img: icon1, alt: "Smart Home Icons 1" },
  { img: icon2, alt: "Smart Home Icons 2" },
];

function SecondSection() {
  return (
    <section className="w-full min-h-screen flex flex-col py-16 px-4">
      <div className="w-full flex flex-col md:flex-row justify-center items-center gap-12 mb-10">
      
        <div className="grid grid-cols-2 grid-rows-2 gap-7">
          {leftCards.map((card, idx) => (
            <div
              key={idx}
              className="overflow-hidden flex items-center justify-center"
              style={{ width: "160px", height: "160px" }}
            >
              <img
                src={card.img}
                alt={card.alt}
                className="w-[200px] h-[120px] object-contain"
              />
            </div>
          ))}
        </div>
       
        <div className="flex justify-center items-center gap-8">
          {phones.map((phone, i) => (
            <img
              key={i}
              src={phone.img}
              alt={phone.alt}
              className="w-[200px] h-[350px] object-contain"
            />
          ))}
        </div>
      </div>
      <div className="max-w-4xl mx-auto flex flex-col items-center mt-2">
        <h2 className="font-extrabold text-4xl md:text-5xl text-sky-900 mb-3 text-center">
          Simplify Your Life with VJSL
        </h2>
        <h2 className="text-lg font-medium text-gray-800 mb-5 text-center opacity-80">
          Embrace the Future of Connectivity and Automation
        </h2>
        <p className="text-gray-700  text-base md:text-xl text-center leading-relaxed">
          Welcome to VJ Smart Living, where we specialize in scalable software and IoT integration to make your life easier. Our smart devices are designed for both homeowners and businesses, providing automation for everyday tasks and real-time data for better decision-making. From smart thermostats that optimize energy usage to security cameras that keep your property safe, we have everything you need to create a connected environment. Experience the convenience of a smarter home or business with our cutting-edge solutions.
        </p>
      </div>
    </section>
  );
}

export default SecondSection;
