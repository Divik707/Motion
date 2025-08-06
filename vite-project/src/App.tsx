import {motion} from "motion/react";

function App() {
  return(
    <div className="[perspective::1000px] [transform-style:preserve-3d] flex justify-center items-center bg-neutral-950 h-screen w-full">
      <motion.button
      whileHover={{
        rotateX:20,
        rotateY:20,
        boxShadow: "0px 20px 50px rgba(8,112,184,0.7)"
      }}
      style={{
        translateZ:100
      }}
      transition={{
        duration:0.6,
        ease:"easeInOut"
      }}
      className="relative group bg-neutral-50 text-2xl px-4 py-2 text-shadow-neutral-950 rounded-lg  shadow-amber-300">
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-r from-transparent via-cyan-400 to-transparent h-px w-3/4 mx-auto"></span>
        <span className="absolute opacity-0 group-hover:opacity-100 transition duration-300 inset-x-0 bottom-0 bg-gradient-to-r from-transparent via-cyan-400 to-transparent h-[4px] w-full mx-auto blur-sm"></span>
        <p className="hover:text-cyan-300">Subscribe</p>
        </motion.button>
    </div>
  )
}

export default App;