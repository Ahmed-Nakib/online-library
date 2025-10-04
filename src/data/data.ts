
type booksType = {
  id: number;         
  title: string;
  author: string;
  downloads: number;
  image: string;
};

export const booksData: booksType[] = [
  {
    id: 1,
    title: "পথের পাঁচালী",
    author: "বিভূতিভূষণ বন্দ্যোপাধ্যায়",
    downloads: 51455,
    image: "/book.jpg",
  },
  {
    id: 2,
    title: "ছোটদের বিদ্যাসাগর",
    author: "আনিসুল হক",
    downloads: 29875,
    image: "/book.jpg",
  },
  {
    id: 3,
    title: "উন্নত জীবন",
    author: "ড. মুহম্মদ রহমান",
    downloads: 27500,
    image: "/book.jpg",
  },
  {
    id: 4,
    title: "শ্রেষ্ঠ গল্প বনফুল",
    author: "বনফুল",
    downloads: 25819,
    image: "/book.jpg",
  },
  {
    id: 5,
    title: "ঠাকুরমার ঝুলি",
    author: "দক্ষিণারঞ্জন মিত্র মজুমদার",
    downloads: 25372,
    image: "/book.jpg",
  },
  {
    id: 6,
    title: "একাত্তরের দিনগুলি",
    author: "জাহানারা ইমাম",
    downloads: 20102,
    image: "/book.jpg",
  },
];
