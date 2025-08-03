import {motion} from 'framer-motion';

const GalleryCard = ({ item }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.3 }}
    whileHover={{ scale: 1.03 }}
    className="rounded-lg overflow-hidden shadow-md hover:shadow-xl bg-slate-200 transition"
  >
    <img src={item.imageUrl} alt={item.title} className="w-full h-auto rounded-t-lg" />
    <div className="p-4">
      <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
      <p className="text-sm text-gray-500">{item.category}</p>
    </div>
  </motion.div>

);

export default GalleryCard;