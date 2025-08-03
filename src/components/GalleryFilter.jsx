import { motion } from "framer-motion";

const GalleryFilter = ({ onFilter, onSort }) => {
  const categories = ["All", "Nature", "Tech", "Animals", "Culture", "Food", "Art", "History", "Architecture"];

  return (
    <div className="flex gap-3 mb-6 flex-wrap">
      {categories.map(cat => (
        <motion.button
          key={cat}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onFilter(cat)}
          className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium hover:bg-gray-200"
        >
          {cat}
        </motion.button>
      ))}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onSort("popularity")}
        className="px-4 py-2 bg-blue-100 rounded-full text-sm font-medium"
      >
        Sort: Popularity
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onSort("date")}
        className="px-4 py-2 bg-green-100 rounded-full text-sm font-medium"
      >
        Sort: Newest
      </motion.button>
    </div>
  );
};


export default GalleryFilter;