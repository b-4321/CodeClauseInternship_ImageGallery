import { motion } from "framer-motion";
import GalleryCard from "./GalleryCard";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const GalleryGrid = ({ items }) => (
  <motion.div
    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
    variants={container}
    initial="hidden"
    animate="show"
  >
    {items.map(item => (
      <GalleryCard key={item.id} item={item} />
    ))}
  </motion.div>
);


export default GalleryGrid;