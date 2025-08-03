import { useState } from "react";
import { galleryItems } from "./data";
import GalleryFilter from "./GalleryFilter";
import GalleryGrid from "./GalleryGrid";
import Header from "./Header";
import { motion } from "framer-motion";     
import { div } from "framer-motion/client";
import PageWrapper from "./PageWrapper";



const GalleryApp = () => {
  const [filteredItems, setFilteredItems] = useState(galleryItems);

  const handleFilter = (category) => {
    if (category === "All") setFilteredItems(galleryItems);
    else {
      setFilteredItems(galleryItems.filter(item => item.category === category));
    }
  };

  const handleSort = (method) => {
    const sorted = [...filteredItems].sort((a, b) => {
      return method === "popularity"
        ? b.popularity - a.popularity
        : new Date(b.date) - new Date(a.date);
    });
    setFilteredItems(sorted);
  };

  return (
     
    <div className="p-6">
     <PageWrapper>
      <Header />
      <GalleryFilter onFilter={handleFilter} onSort={handleSort} />
      <GalleryGrid items={filteredItems} />
     </PageWrapper>
    </div>
  );
};

export default GalleryApp;