import { useEffect, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import {
  FaStar,
  FaRegCheckCircle,
  FaRegThumbsUp,
  FaAward,
} from "react-icons/fa";

import phoneImg from "../assets/rooms_light-CPFWONnz.png";
import card1 from "../assets/img7-BKusSc8E.webp";
import card2 from "../assets/img8-Cesknods.webp";
import switchImg from "../assets/Screenshot 2025-08-17 161546.png";


const cardArcConfig = [
  { bg: "bg-purple-300", rotation: "-rotate-[10deg]", z: 10, offset: {left: "4%", top: "21%"} },
  { bg: "bg-green-400",  rotation: "-rotate-[4deg]",  z: 20, offset: {left: "20%", top: "36%"} },
  { bg: "bg-violet-500", rotation: "rotate-[2deg]",   z: 30, offset: {left: "38%", top: "44%"} },
  { bg: "bg-sky-300",    rotation: "rotate-[8deg]",   z: 40, offset: {left: "58%", top: "39%"} },
  { bg: "bg-orange-400", rotation: "rotate-[13deg]",  z: 50, offset: {left: "80%", top: "18%"} },
];

const features = [
  {
    icon: <FaStar size={40} />,
    title: "Simplify Your Life with Automation",
    text: "Streamline everyday tasks and enjoy more convenience",
  },
  {
    icon: <FaRegCheckCircle size={40} />,
    title: "Enhance Energy Efficiency with Smart Devices",
    text: "Reduce energy consumption and save on utility bills",
  },
  {
    icon: <FaRegThumbsUp size={40} />,
    title: "Boost Security and Peace of Mind",
    text: "Stay connected to your home or business wherever you are.",
  },
  {
    icon: <FaAward size={40} />,
    title: "Seamless Integration",
    text: "Our IoT solutions seamlessly integrate with your existing systems, reducing implementation complexity.",
  },
];

const cards = [
  {
    img: card1,
    title: "Enhance Your Access with us",
    desc: `A leading software and IoT solutions provider driving digital innovation.
    We specialize in scalable software and IoT integration, empowering businesses to thrive in today's dynamic landscape.
    Our devices are designed to make your life easier by automating everyday tasks and providing real-time data for better decision-making.
    From smart thermostats to security cameras, we have everything you need to create a connected environment.`,
  },
  {
    img: card2,
    title: "Smart Living. Smart Future.",
    desc: `Experience the next level of automation with VJSL's intelligent devices.
    Effortlessly control your home, ensure safety, and save energy.
    Our smart solutions create a modern, connected environment, making everyday living simpler and more enjoyable for you and your family.`,
  },
];

export default function FeatureSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIndex((idx) => (idx === cards.length - 1 ? 0 : idx + 1));
    }, 4000);
    return () => clearTimeout(timer);
  }, [index]);

  const { img, title, desc } = cards[index];

  return (
    <>
    
      <section className="w-full flex flex-col md:flex-row items-start justify-between px-6 md:px-20 py-12 bg-white relative min-h-[590px]">
        
        <div className="flex-1 pt-16 pl-2 max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800 leading-tight mb-8">
            Elevate your decor with our<br />
            touch switch panels,<br />
            perfectly matching your wall colors!
          </h1>
          <p className="mt-1 text-2xl text-gray-600 leading-normal">
            Choose from a wide variety of stylish smart switches that blend seamlessly into your home’s interior.
          </p>
        </div>
        <div className="flex-1 relative h-[490px] flex items-center justify-center">
          <div className="relative w-full h-full" style={{ minWidth: "900px" }}>
            {cardArcConfig.map((card, i) => (
              <div
                key={i}
                className={`
                  absolute w-[330px] h-[330px] rounded-3xl shadow-2xl
                  flex items-center justify-center
                  ${card.bg}
                  ${card.rotation}
                `}
                style={{
                  ...card.offset,
                  zIndex: card.z,
                  boxShadow: "0 12px 56px 0 rgba(30,30,68,.15)"
                }}
              >
                <img
                  src={switchImg}
                  alt="Switch"
                  className="w-[220px] h-auto drop-shadow-lg"
                  draggable={false}
                  style={{ borderRadius: 15 }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        style={{ background: "linear-gradient(240deg, #bae6fd 65%, #ffffff 100%)" }}
        className="w-full relative overflow-hidden"
      >
        <div
          className="w-full min-h-[60vh] flex flex-col items-center justify-center px-4 py-12"
          style={{ background: "linear-gradient(240deg, #bae6fd 65%, #ffffff 100%)" }}
        >
          <div className="flex flex-col md:flex-row items-center justify-center w-full max-w-6xl gap-8">
            
            <div className="w-full md:w-1/2 flex justify-center items-center mb-8 md:mb-0">
              <AnimatePresence mode="wait">
                <motion.img
                  key={index}
                  src={img}
                  alt={title}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5 }}
                  className="max-w-2xl w-full h-[90vh] object-cover rounded-[4rem] shadow-2xl bg-white"
                />
              </AnimatePresence>
            </div>
          
            <div className="w-full md:w-1/2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-6"
                >
                  <h2 className="font-extrabold text-4xl md:text-5xl text-sky-900 mb-6">{title}</h2>
                  <p className="text-sky-900 text-base md:text-lg leading-relaxed">{desc}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        
        <div className="w-full min-h-[70vh] flex flex-col md:flex-row items-center justify-center px-4 py-12 bg-white">
          <div className="w-full md:w-1/2 flex justify-center items-center mb-8 md:mb-0">
            <img
              src={phoneImg}
              alt="VJ Smart Living Rooms"
              className="max-w-xs w-full rounded-[2rem]"
            />
          </div>
          <div className="w-full md:w-1/2 flex flex-col justify-center px-4 md:px-12">
            <h2 className="font-extrabold text-4xl md:text-5xl text-sky-900 mb-6">
              Enhance Your Lifestyle
            </h2>
            <h3 className="text-lg md:text-xl font-medium text-sky-900 mb-4">
              Embrace the Future of Connectivity and Automation
            </h3>
            <p className="text-sky-900 text-base md:text-lg leading-relaxed">
              At VJ Smart Living, we specialize in scalable software and IoT integration to simplify your life.
              Our smart devices automate everyday tasks and provide real-time data for better decision-making.
              From energy-efficient thermostats to advanced security cameras, our solutions create a connected
              environment that enhances your lifestyle.
            </p>
          </div>
        </div>

        <div className="w-full min-h-[75vh] py-16 px-4 flex flex-col items-center relative z-10">
          <h2 className="font-extrabold text-3xl md:text-5xl text-sky-900 mb-14 text-center relative z-10">
            Experience the Power of future-ready smart devices
          </h2>
          <div className="flex flex-col md:flex-row gap-10 justify-center w-full max-w-5xl mx-auto z-10">
            {features.map((feature, idx) => (
              <div key={idx} className="flex flex-col items-center text-center flex-1 max-w-xs px-4">
                <div className="mb-5 text-yellow-300">{feature.icon}</div>
                <h3 className="font-bold text-lg md:text-xl text-sky-900 mb-3">{feature.title}</h3>
                <p className="text-sky-900 text-base md:text-lg">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>

        
        <svg
          className="absolute bottom-0 left-0 w-full pointer-events-none"
          viewBox="0 0 1440 120"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,120 L0,120 Z" fill="#fff" />
        </svg>
      </section>
    </>
  );
}
