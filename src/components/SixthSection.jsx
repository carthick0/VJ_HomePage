import { FaStar } from 'react-icons/fa';
import kapilImg from "../assets/kapil_sanwara-DJ3UG-C_.jpg";
import bholaImg from "../assets/bhola_sharma-DPa2F17R.jpg";
import vivekImg from "../assets/vivek_singh-mXFRJ-Vy.jpg";
import FeatureSection from './FeatureSection';

const testimonials = [
  {
    img: kapilImg,
    text: `A leading software and IoT solutions provider driving digital innovation. Specialize in scalable software and IoT integration.`,
    name: "Kapil Sanwara",
  },
  {
    img: bholaImg,
    text: `Smart devices by VJSL automate everyday tasks and provide real-time data for better decision-making.`,
    name: "Shivam Sharma",
  },
  {
    img: vivekImg,
    text: `Best place to work, VJ Smart Living providing Future ready solutions in IoT domain. I'm feeling so proud to work here.`,
    name: "Vivek Singh",
  },
];

function SixthSection() {
  return (
    <>
      <FeatureSection/>
      <section className="w-full h-screen flex flex-col items-center justify-center bg-white">
        <h2 className="font-extrabold text-5xl md:text-4xl text-sky-900 mb-40 text-center">
          Warm words from users
        </h2>
        <div className="flex flex-col md:flex-row gap-8 justify-center w-full">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-[#bae6fd] rounded-xl shadow-lg p-8 flex flex-col items-center max-w-xs mx-8
                          transform transition-transform duration-400 hover:scale-105"
              >
              <img
                src={t.img}
                alt={t.name}
                className="w-28 h-28 object-cover rounded-full mb-4"
              />
              <div className="flex gap-1 mb-2">
                {[...Array(5)].map((_, idx) =>
                  <FaStar key={idx} className="text-yellow-400" />
                )}
              </div>
              <hr className="border-t border-sky-200 w-16 mb-4" />
              <p className="text-sky-800 text-center mb-4">{t.text}</p>
              <div className="font-bold text-sky-900">{t.name}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default SixthSection;
