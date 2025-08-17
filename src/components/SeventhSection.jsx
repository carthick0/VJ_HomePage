// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

function SeventhSection() {
  return (
    <>
      <section
        className="min-h-[60vh] flex flex-col justify-center items-center text-center px-4 relative"
        style={{
          background: 'linear-gradient(120deg, #bae6fd 65%, #ffffff 100%)'
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: -32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-extrabold text-4xl md:text-5xl lg:text-6xl text-sky-900 mb-4 drop-shadow-lg"
        >
          Simplify Your Life with VJ Smart Living (VJSL)
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-lg font-medium text-sky-700 mb-8 tracking-wide"
        >
          Embrace the Future of Connectivity and Automation
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col md:flex-row gap-4 justify-center items-center mb-10"
        >
          <button className="px-7 py-3 rounded border border-sky-900 bg-sky-900 text-white font-semibold hover:bg-white hover:text-sky-900 shadow-lg transition duration-200">
            Explore Our Smart Devices
          </button>
          <button className="px-7 py-3 rounded border border-sky-900 bg-transparent text-sky-900 font-semibold hover:bg-sky-900 hover:text-white shadow-lg transition duration-200">
            CONTACT
          </button>
        </motion.div>

        <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 90">
          <path fill="#ffffff" fillOpacity="1" d="M0,32L1440,0L1440,90L0,90Z"></path>
        </svg>
      </section>

      <section
        className="min-h-[40vh] flex flex-col justify-center items-center text-center px-4"
        style={{
          background: '#ffffff'
        }}
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-extrabold text-4xl md:text-5xl lg:text-6xl text-sky-700 mb-6"
        >
          Step into a world of elevated comfort right in your own home!
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="max-w-2xl mx-auto text-lg text-sky-900/90"
        >
          At VJSL, we're dedicated to making your living space smarter without
          draining your wallet. Our goal? To redefine the way you live by adding
          luxury and convenience to every corner. Come join us in revolutionizing
          Indian households, making them safer and more comfortable than ever
          before. Don't miss out – grab the best smart home solution today!
        </motion.p>
      </section>
    </>
  );
}

export default SeventhSection;
