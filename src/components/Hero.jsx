import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { styles } from '../styles';
import { navLinks } from '../constants';
import { bwmap, worldmap } from '../assets';

const Hero = () => {
  return (
    <>
      <div className="absolute top-0 left-0 z-0 h-[100vh] w-screen">
        <img
          src={bwmap}
          alt="world map"
          className="w-full h-full sm:block hidden object-cover"
        />
      </div>
      <div className="absolute top-0 left-0 z-0 h-[100vh] w-screen">
        <img
          src={worldmap}
          alt="world map"
          className="w-full h-full sm:hidden block object-cover"
        />


      </div>
      <section
        className="relative flex sm:flex-row flex-col w-full h-screen mx-auto 
        sm:bg-hero bg-hero-mobile overflow-hidden">
        <div
          className={`absolute inset-0 sm:top-[250px] top-[150px] 
          lg:top-[150px] xl:top-[250px] ${styles.paddingX} 
          max-w-7xl mx-auto flex flex-row items-start
          justify-between gap-3`}>
          <div className="flex flex-col justify-center items-center mt-5 ml-3">
            <div className="w-5 h-5 rounded-full bg-[#0a0a0a] sm:hidden" />
            <div className="w-1 sm:h-80 h-40 bw-gradient sm:hidden" />
          </div>

          <div>
            <h1
              className={`${styles.heroHeadText} text-eerieBlack font-poppins uppercase`}>
              Hi, I'm{' '}
              <span
                className="sm:text-battleGray sm:text-[90px] 
                text-eerieBlack text-[50px] font-mova
                font-extrabold uppercase">
                John paul Samia
              </span>
            </h1>
            <p className={`${styles.heroSubText} mt-2 text-neutral-600`}>
              I believe in the power of collaboration, where diverse ideas come together to create exceptional software.            </p>
          </div>
          <div
            className="w-screen flex flex-col items-start 
            justify-center sm:-ml-[3rem] xxs:mt-4"></div>

          <div></div>
        </div>

        <div
          className="absolute xs:bottom-10 bottom-32 w-full 
          flex justify-center items-center">
          <a href="#about">
            <div
              className="w-[35px] h-[64px] rounded-3xl border-4 
            border-french flex
            justify-center items-start p-2">
              <motion.div
                animate={{
                  y: [0, 24, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatType: 'loop',
                }}
                className="w-3 h-3 rounded-full bg-taupe mb-1"
              />
            </div>
          </a>
        </div>

        {/* Your image comes here. Feel free to remove image if you don't plan to have one.*/}
        {/* <div>
          <img
            className="absolute bottom-0 ml-[30vw] lg:ml-[60vw] md:ml-[50vw] xmd:ml-[55vw] 2xl:ml-[65vw] sm:h-[90vh] md:h-[70vh] xl:h-[80vh]"
            src={pagan}
            alt="shaquille"
          />
        </div> */}
      </section>
      {/* Contact Info Bottom Right */}
      <div className="hidden sm:block fixed bottom-8 right-8 z-20 bg-white/90 rounded-lg shadow-lg p-5 text-left max-w-xs border border-taupe">
        <h3 className="text-lg font-bold text-eerieBlack mb-2">Contact</h3>
        <div className="flex gap-2 mb-2">
          <span className="font-semibold text-eerieBlack text-sm">Email:</span>
          <a href="mailto:megatech186877@gmail.com" className="block text-neutral-700 hover:text-taupe transition-colors text-sm">megatech186877@gmail.com</a>
        </div>
        <div className="flex gap-2">
          <span className="font-semibold text-eerieBlack text-sm">Address:</span>
          <address className="not-italic text-neutral-700 text-sm leading-tight">
            Poinsettia Avenue 406, Angeles, 2009, Philippines
          </address>
        </div>
      </div>
    </>
  );
};

export default Hero;
