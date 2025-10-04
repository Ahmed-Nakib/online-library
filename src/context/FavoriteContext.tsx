// src/context/FavoriteContext.tsx
import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

// 1️⃣ Type declare আগে
export type booksType = {
  id: number;         
  title: string;
  author: string;
  downloads: number;
  image: string;
};

// 2️⃣ Sample data
export const booksData: booksType[] = [
  { id: 1, title: "পথের পাঁচালী", author: "বিভূতিভূষণ বন্দ্যোপাধ্যায়", downloads: 51455, image: "/book.jpg" },
  { id: 2, title: "ছোটদের বিদ্যাসাগর", author: "আনিসুল হক", downloads: 29875, image: "/book.jpg" },
  { id: 3, title: "উন্নত জীবন", author: "ড. মুহম্মদ রহমান", downloads: 27500, image: "/book.jpg" },
  { id: 4, title: "শ্রেষ্ঠ গল্প বনফুল", author: "বনফুল", downloads: 25819, image: "/book.jpg" },
  { id: 5, title: "ঠাকুরমার ঝুলি", author: "দক্ষিণারঞ্জন মিত্র মজুমদার", downloads: 25372, image: "/book.jpg" },
  { id: 6, title: "একাত্তরের দিনগুলি", author: "জাহানারা ইমাম", downloads: 20102, image: "/book.jpg" },
];

// 3️⃣ Context create
const FavoriteContext = createContext<{
  favorites: booksType[];
  addFavorite: (item: booksType) => void;
  removeFavorite: (id: number) => void;
}>({
  favorites: [],
  addFavorite: () => {},
  removeFavorite: () => {},
});

// 4️⃣ Provider
export const FavoriteProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<booksType[]>([]);

  const addFavorite = (item: booksType) => {
    if (!favorites.find((fav) => fav.id === item.id)) {
      setFavorites([...favorites, item]);
    }
  };

  const removeFavorite = (id: number) => {
    setFavorites(favorites.filter((fav) => fav.id !== id));
  };

  return (
    <FavoriteContext.Provider value={{ favorites, addFavorite, removeFavorite }}>
      {children}
    </FavoriteContext.Provider>
  );
};

// 5️⃣ Custom hook
export const useFavorites = () => useContext(FavoriteContext);
