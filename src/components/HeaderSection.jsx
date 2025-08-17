import React, { useState } from "react";
import { FaFan, FaLightbulb, FaTv, FaMusic, FaHome, FaCog } from "react-icons/fa";
import { MdAcUnit, MdSecurity, MdCameraAlt } from "react-icons/md";
import { FiSearch, FiBell, FiUser } from "react-icons/fi";

const devices = [
  { id: 1, type: "fan", label: "Fan" },
  { id: 2, type: "light", label: "Light" },
  { id: 3, type: "ac", label: "AC" },
  { id: 4, type: "tv", label: "TV" },
  { id: 5, type: "music", label: "Music" },
  { id: 6, type: "security", label: "Security" },
  { id: 7, type: "camera", label: "Camera" },
];

const icons = {
  fan: <FaFan size={22} />,
  light: <FaLightbulb size={22} />,
  ac: <MdAcUnit size={22} />,
  tv: <FaTv size={22} />,
  music: <FaMusic size={22} />,
  security: <MdSecurity size={22} />,
  camera: <MdCameraAlt size={22} />,
};

export function BigParallelogramCard() {
  const [search, setSearch] = useState("");
  const [toggled, setToggled] = useState({});

  const handleToggle = (id) => {
    setToggled((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredDevices = devices.filter((d) =>
    d.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className="relative mx-auto my-10 rounded-2xl shadow-xl flex w-full max-w-[760px] min-h-[420px]"
      style={{
        clipPath: "polygon(60px 0, 100% 0, calc(100% - 45px) 100%, 0 100%)",
      }}
    >
      {/* Left section */}
      <div className="w-16 bg-white text-white flex flex-col items-center py-6 gap-6 rounded-l-2xl">
        <FaHome className="text-xl cursor-pointer hover:text-sky-400" />
        <FaFan className="text-xl cursor-pointer hover:text-sky-400" />
        <FaLightbulb className="text-xl cursor-pointer hover:text-sky-400" />
        <FaCog className="text-xl cursor-pointer hover:text-sky-400" />
      </div>

      
      <div className="flex-1 p-4 sm:p-6 bg-white rounded-r-2xl">
        
        <div className="flex flex-col sm:flex-row items-center justify-between mb-6 sm:mb-8 gap-4 sm:gap-0">
          <div className="flex items-center bg-gray-100 rounded-full px-4 py-[6px] gap-3 w-full sm:w-[220px] shadow-sm">
            <FiSearch className="text-gray-500" />
            <input
              type="text"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent text-gray-700 placeholder-gray-400 outline-none flex-1 text-sm"
            />
          </div>
          <div className="flex gap-4 text-gray-600 text-xl">
            <FiBell className="cursor-pointer hover:text-sky-500 transition" />
            <FiUser className="cursor-pointer hover:text-sky-500 transition" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 ">
          {filteredDevices.map((device) => (
            <div
              key={device.id}
              className="flex items-center justify-between bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition mr-8"
            >
              <div className="flex items-center gap-3 mr-">
                <div className="w-10 h-10 rounded-xl bg-sky-500 bg-opacity-20 flex items-center justify-center text-lg">
                  {icons[device.type]}
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{device.label}</p>
                  <p className="text-xs text-gray-400">Living Room</p>
                </div>
              </div>
              <div
                className={`w-12 h-6 rounded-full flex items-center p-1 cursor-pointer transition ${
                  toggled[device.id] ? "bg-sky-500" : "bg-gray-300"
                }`}
                onClick={() => handleToggle(device.id)}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full shadow transform transition ${
                    toggled[device.id] ? "translate-x-6" : "translate-x-0"
                  }`}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HeaderSection() {
  return (
    <div
      className="mb-6 p-6 sm:p-8 rounded-xl"
      style={{
        background: "linear-gradient(120deg, #bae6fd 65%, #ffffff 100%)",
      }}
    >
      <div className="flex flex-col md:flex-row items-center justify-between min-h-[500px] gap-8">
        
        <div className="text-center md:text-left max-w-xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-sky-900 mb-6">
            Simplify Your Life <br /> with VJ Smart Living
          </h1>
          <p className="text-gray-600 font-bold text-lg sm:text-xl lg:text-2xl">
            Embrace the Future of Connectivity and Automation
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button
              className="rounded-xl px-6 py-3 font-semibold shadow text-black
                bg-gradient-to-r from-sky-400 via-cyan-400 to-blue-400
                bg-[length:200%_200%] bg-left-top animate-gradient-x
                hover:bg-right-bottom transition-all duration-500"
            >
              Explore Our Smart Devices
            </button>
            <button
              className="rounded-xl px-6 py-3 font-semibold border-2 border-sky-400 text-sky-400
                hover:bg-gradient-to-r hover:from-sky-400 hover:via-cyan-400 hover:to-blue-400
                hover:text-black transition-all duration-500"
            >
              Contact
            </button>
          </div>
        </div>

        
        <div className="w-full flex justify-center md:justify-end">
          <BigParallelogramCard />
        </div>
      </div>
    </div>
  );
}
