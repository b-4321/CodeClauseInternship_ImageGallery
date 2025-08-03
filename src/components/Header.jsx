import { motion } from "framer-motion";

const PageTitle = () => (
  <motion.h1
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5 }}
    className="text-6xl font-bold text-center text-slate-300 mb-8 border-8 border-yellow-200 rounded-lg p-4 shadow-lg shadow-yellow-300"
    style={{ backgroundImage: "url('./public/Images/art.jpg')" }}
  >
    Image Gallery
  </motion.h1>
);

export default PageTitle;