import switch1 from "../assets/Screenshot 2025-08-17 161546.png"
import switch2 from "../assets/Screenshot 2025-08-17 161554.png"
import switch3 from "../assets/Screenshot 2025-08-17 161600.png"
import switch4 from "../assets/Screenshot 2025-08-17 161608.png"

const switches=[
    {
        img:switch1,
        
    },
    {
        img:switch2,
        
    },
    {
        img:switch3,
        
    },
    {
        img:switch4,
        
    }
]
function SmartSwitches() {
  return (
    <section
      className="w-full min-h-screen flex flex-col items-center justify-start py-16 px-4"
      style={{
        background: 'linear-gradient(120deg, #bae6fd 65%, #ffffff 100%)',
      }}
    >
      <h2 className="font-extrabold text-4xl md:text-6xl text-sky-900 text-center mb-4 drop-shadow-xl">
        Smart Switches for a Smarter Home
      </h2>
      <h3 className="font-medium text-xl md:text-2xl text-sky-950 text-center mb-6 opacity-90">
        Control Your Home with the Touch of a Button
      </h3>
      <p className="max-w-4xl mx-auto text-sky-900 text-lg text-center mb-14 opacity-90">
        VJ Smart Living offers a wide range of smart switches that allow you to control your home's lighting, appliances, and more with the touch of a button. Upgrade your home with VJ Smart Living today and experience the convenience and control of a smarter home.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {switches.map((sw, idx) => (
          <div key={idx} className="flex justify-center transform transition-transform duration-400 hover:scale-105">
            <img
              src={sw.img}
              alt={sw.alt}
              className="w-[350px] h-[160px] object-contain rounded-lg"
            />
          </div>
        ))}
      </div>
    </section>
    )
}
export default SmartSwitches;