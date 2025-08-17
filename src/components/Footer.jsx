import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from 'react-icons/fa';
import photo from '../assets/photo.svg'; // adjust path as needed
import FeatureSection from './FeatureSection';


function Footer() {
  return (
    <>
   <footer className="bg-black text-green-400 pt-12 pb-6 px-6">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:justify-between items-center md:gap-x-8">
              
              <div className="mb-8 md:mb-0 flex flex-col items-center">
                  <div
                      className="rounded-full p-[2px]"
                      style={{
                          background: "linear-gradient(90deg, #10b981, #38bdf8)",
                          width: "9rem",
                          height: "9rem",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                      }}
                  >
                      <div className="bg-black rounded-full w-36 h-36 flex items-center justify-center">
                          <img src={photo} alt="Company Logo" className="w-24 h-24 object-contain" />
                      </div>
                  </div>
              </div>


             
              <div className="flex flex-wrap md:flex-nowrap gap-12 justify-center w-full md:w-auto">
                  
                  <div className="bg-black bg-opacity-60 rounded-xl p-4 backdrop-blur-md shadow-lg">
                      <h3 className="font-bold text-white mb-3 text-lg">Company</h3>
                      <ul className="space-y-2">
                          {["Home", "About Us", "Contact Us"].map(item => (
                              <li key={item}>
                                  <a href="#" className="hover:text-green-300 transition-colors duration-300 ">{item}</a>
                              </li>
                          ))}
                      </ul>
                  </div>


                  <div className="bg-black bg-opacity-60 rounded-xl p-4 backdrop-blur-md shadow-lg">
                      <h3 className="font-bold text-white mb-3 text-lg">Services</h3>
                      <ul className="space-y-2">
                          {["Development", "Consulting"].map(item => (
                              <li key={item}>
                                  <a href="#" className="hover:text-green-300 transition-colors duration-300">{item}</a>
                              </li>
                          ))}
                      </ul>
                  </div>


                  
                  <div className="bg-black bg-opacity-60 rounded-xl p-4 backdrop-blur-md shadow-lg">
                      <h3 className="font-bold text-white mb-3 text-lg">Policies</h3>
                      <ul className="space-y-2">
                          {["Privacy & Policy", "Terms & Conditions"].map(item => (
                              <li key={item}>
                                  <a href="#" className="hover:text-green-300 transition-colors duration-300">{item}</a>
                              </li>
                          ))}
                      </ul>
                  </div>


                  
                  <div className="bg-black bg-opacity-60 rounded-xl p-4 backdrop-blur-md shadow-lg">
                      <h3 className="font-bold text-white mb-3 text-lg">Connect</h3>
                      <ul className="space-y-2">
                          {[
                              { Icon: FaFacebookF, label: "Facebook", href: "#" },
                              { Icon: FaInstagram, label: "Instagram", href: "#" },
                              { Icon: FaTwitter, label: "Twitter", href: "#" },
                              { Icon: FaLinkedinIn, label: "LinkedIn", href: "#" },
                              // eslint-disable-next-line no-unused-vars
                          ].map(({ Icon, label, href }) => (
                              <li key={label} className="flex items-center gap-4 group cursor-pointer">
                                  <Icon className="group-hover:text-green-300 group-hover:scale-125 transition-all duration-300" />
                                  <a href={href} className="hover:text-green-300 transition-colors duration-300">{label}</a>
                              </li>
                          ))}
                      </ul>
                  </div>
              </div>
          </div>


          <div className="text-center mt-10 text-white">
              © {new Date().getFullYear()} VJ Smart Living Pvt. Ltd<br />
              All Rights Reserved
          </div>
      </footer></>
  );
}


export default Footer;
