import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { Search, ShoppingBag, User, ArrowRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    bgColor: '#FF4500', // Orange
    headlineLine1: 'Wear your',
    headlineLine2: 'Style',
    headlineLine3: 'with Comfort',
    gradientText: 'from-black to-gray-800',
    imgUrl: '/images.png',
    desc: 'Experience the perfect blend of style and comfort with the new Nike Air Max collection. Designed for your everyday journey.'
  },
  {
    id: 2,
    bgColor: '#1E3A8A', // Deep Blue
    headlineLine1: 'Run',
    headlineLine2: 'Faster',
    headlineLine3: 'than Ever',
    gradientText: 'from-cyan-300 to-blue-200',
    imgUrl: '/images-removebg-preview.png',
    desc: 'Push your limits with responsive cushioning and advanced traction. Built for athletes who demand the absolute best.'
  },
  {
    id: 3,
    bgColor: '#10b981', // Emerald Green instead of Dark, fits the green shoe better if images(5) is the green one!
    headlineLine1: 'Own',
    headlineLine2: 'the',
    headlineLine3: 'Streets',
    gradientText: 'from-yellow-300 to-yellow-500',
    imgUrl: '/images (5).png',
    desc: 'Make a bold statement. Premium materials meet iconic design in a shoe that looks as good as it feels.'
  }
];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  
  // Auto-play slider every 5 seconds, but only start after intro is done
  useEffect(() => {
    if (showIntro) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [showIntro]);

  const slide = slides[currentSlide];

  // 3D Mouse Parallax
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-300, 300], [15, -15]);
  const rotateY = useTransform(x, [-300, 300], [-15, 15]);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <>
      <AnimatePresence>
        {showIntro && (
          <motion.div 
            key="intro"
            className="fixed inset-0 z-50 bg-[#0a0a0a] flex flex-col items-center justify-center overflow-hidden"
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          >
            {/* Orange Glow Behind Shoe */}
            <motion.div
              className="absolute w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-[#FF4500] rounded-full blur-[120px] opacity-0"
              animate={{ opacity: 0.4 }}
              transition={{ delay: 0.5, duration: 2 }}
            />
            
            {/* Intro Cinematic Shoe */}
            <motion.div
              className="relative z-10 w-full max-w-[600px] px-8"
              initial={{ scale: 0.6, opacity: 0, y: 0 }}
              animate={{ scale: 1, opacity: 1, y: [0, -15, 0] }}
              transition={{ 
                scale: { duration: 2, ease: "easeOut" },
                opacity: { duration: 2 },
                y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 } 
              }}
            >
              <img src="/images.png" alt="Cinematic Nike" className="w-full h-auto drop-shadow-2xl object-contain" />
            </motion.div>

            {/* Intro Text Reveals */}
            <div className="absolute bottom-[20%] text-center z-20 w-full px-4">
              <motion.h1 
                className="text-white text-5xl md:text-7xl font-black tracking-tighter"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.2, duration: 0.8 }}
              >
                Wear your <span className="text-[#FF4500]">Style</span>
              </motion.h1>
              
              <motion.p
                className="text-gray-400 mt-4 text-lg md:text-xl font-medium tracking-wide"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.8, duration: 0.8 }}
              >
                Experience the perfect blend of comfort
              </motion.p>
            </div>
            
            {/* Hidden timer to close intro */}
            <motion.div 
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              onAnimationComplete={() => setTimeout(() => setShowIntro(false), 4500)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        className="min-h-screen text-white dot-bg relative overflow-hidden font-sans transition-colors duration-1000 ease-in-out"
        style={{ backgroundColor: slide.bgColor }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
      
      {/* Background watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black text-black/5 -z-10 select-none whitespace-nowrap tracking-tighter">
        NIKE AIR
      </div>

      {/* Navbar */}
      <nav className="w-full flex items-center justify-between px-8 md:px-16 py-6 max-w-[1440px] mx-auto relative z-20">
        <div className="text-3xl font-black tracking-tighter cursor-pointer hover:scale-105 transition-transform">
          NIKE
        </div>
        
        <div className="hidden md:flex space-x-12 text-sm font-bold tracking-wide">
          {['Men', 'Women', 'Kids'].map((item) => (
            <a key={item} href="#" className="relative overflow-hidden group py-2">
              <span className="group-hover:-translate-y-full inline-block transition-transform duration-300">{item}</span>
              <span className="absolute top-full left-0 group-hover:-translate-y-full inline-block transition-transform duration-300 text-black">{item}</span>
            </a>
          ))}
          <a href="#" className="relative overflow-hidden group py-2 text-yellow-300">
            <span className="group-hover:-translate-y-full inline-block transition-transform duration-300">Sale</span>
            <span className="absolute top-full left-0 group-hover:-translate-y-full inline-block transition-transform duration-300 text-black">Sale</span>
          </a>
        </div>
        
        <div className="flex space-x-6">
          <button className="hover:scale-110 hover:text-black transition-all p-2 rounded-full hover:bg-white/10"><Search size={22} /></button>
          <button className="hover:scale-110 hover:text-black transition-all p-2 rounded-full hover:bg-white/10 relative">
            <ShoppingBag size={22} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-yellow-300 rounded-full"></span>
          </button>
          <button className="hover:scale-110 hover:text-black transition-all p-2 rounded-full hover:bg-white/10"><User size={22} /></button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-[1440px] mx-auto px-8 md:px-16 pt-4 md:pt-10 flex flex-col md:flex-row items-center relative z-10 h-[calc(100vh-100px)] pb-20">
        
        {/* Left Text Column with AnimatePresence */}
        <div className="flex-1 z-20 w-full relative h-[350px] md:h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentSlide}
              initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -40, filter: 'blur(10px)' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 flex flex-col justify-center"
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="w-12 h-[2px] bg-white"></span>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-white">Just Do It</p>
              </div>
              
              <h1 className="text-5xl md:text-[5rem] lg:text-[6.5rem] font-black leading-[0.9] mb-4 md:mb-6 tracking-tighter">
                {slide.headlineLine1} <br />
                {slide.headlineLine2} <br />
                <span className={`text-transparent bg-clip-text bg-gradient-to-r ${slide.gradientText}`}>
                  {slide.headlineLine3}
                </span>
              </h1>
              
              <p className="text-base md:text-lg text-white/90 max-w-md mb-6 md:mb-8 font-medium leading-relaxed">
                {slide.desc}
              </p>
              
              <div className="flex flex-wrap items-center gap-6">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group bg-black text-white px-8 py-4 rounded-full font-bold text-lg tracking-wide shadow-[0_10px_30px_rgba(0,0,0,0.3)] flex items-center gap-3 transition-colors hover:bg-gray-900 overflow-hidden relative"
                >
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                  <span className="relative z-10">Shop Now</span>
                  <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                </motion.button>
                
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-full font-bold text-lg tracking-wide border-2 border-white hover:bg-white hover:text-black transition-colors"
                >
                  Watch Video
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Shoe Image Column */}
        <div className="flex-1 relative w-full h-[35vh] md:h-full flex items-center justify-center mt-8 md:mt-0" style={{ perspective: '1000px' }}>
          <motion.div
            style={{ rotateX, rotateY }}
            className="relative w-full max-w-[450px] md:max-w-[550px] z-30 flex justify-center items-center h-[300px] md:h-[400px]"
          >
            <AnimatePresence mode="wait">
              <motion.img 
                key={currentSlide}
                src={slide.imgUrl} 
                alt="Nike Shoe"
                className="absolute w-full h-auto drop-shadow-[0_40px_30px_rgba(0,0,0,0.6)] object-contain"
                initial={{ scale: 0.2, opacity: 0, x: 200, rotate: -45 }}
                animate={{ scale: 1, opacity: 1, x: 0, rotate: -15 }}
                exit={{ scale: 0.2, opacity: 0, x: -200, rotate: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />
            </AnimatePresence>
            
            {/* Glowing effect behind the shoe */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-white/10 blur-[100px] rounded-full -z-10 transition-colors duration-1000"></div>
          </motion.div>
        </div>
      </main>

      {/* Bottom Pagination & Scroll Indicator */}
      <div className="absolute bottom-2 md:bottom-3 left-0 w-full px-8 md:px-16 flex justify-between items-center max-w-[1440px] mx-auto left-1/2 -translate-x-1/2 z-20">
        <div className="flex space-x-3">
          {slides.map((_, index) => (
            <div 
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full cursor-pointer transition-all duration-500 ${
                currentSlide === index ? 'w-10 bg-black' : 'w-2 bg-white/50 hover:bg-white'
              }`}
            ></div>
          ))}
        </div>
        
        <div className="flex items-center gap-3 text-sm font-bold tracking-widest uppercase cursor-pointer hover:text-black transition-colors">
          <span className="w-12 h-[2px] bg-white"></span>
          Scroll Down
        </div>
      </div>
      
    </motion.div>
    </>
  );
}

export default App;
