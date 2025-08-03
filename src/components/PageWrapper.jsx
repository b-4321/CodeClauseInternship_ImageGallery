import { motion } from "framer-motion";

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },

};


const PageWrapper = ({ children }) => (
  <motion.div
    variants={pageVariants}
    initial="initial"
    animate="animate"
    exit="exit"
    transition={{ duration: 0.4 }}
    className="min-h-screen bg-white px-6 py-8"
  >
   <div className="max-w-25xl mx-auto bg-slate-700/60 backdrop-blur-md rounded-xl shadow-lg border border-yellow-400/30 p-5">
      {children}
    </div>

  </motion.div>
);

export default PageWrapper;