import { booksData } from "@/data/data";
import { useState } from "react";
import { useFavorites } from "@/context/FavoriteContext"; // ফেভারিট Context import

const BookStore = () => {
const [search, setSearch] = useState("");
const [sort, setSort] = useState("Popular");

const { favorites, addFavorite, removeFavorite } = useFavorites();

const filteredBooks = booksData
.filter((book) =>
book.title.toLowerCase().includes(search.toLowerCase())
)
.sort((a, b) =>
sort === "Popular"
? b.downloads - a.downloads
: a.title.localeCompare(b.title)
);

const isFavorite = (id: number) =>
favorites.some((fav) => fav.id === id);

return  <div className="max-w-7xl mx-auto p-6">
{/* Header */} <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-3"> <h1 className="text-2xl font-bold text-gray-800">বইসমূহ</h1>

    {/* Search and Sort Controls */}
    <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
      <input
        type="text"
        placeholder="Search books..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border rounded-lg px-3 py-2 w-full sm:w-64 focus:ring-2 focus:ring-blue-500"
      />
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="border rounded-lg px-3 py-2 bg-white"
      >
        <option>Popular</option>
        <option>Alphabetical</option>
      </select>
    </div>
  </div>

  {/* Books Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
    {filteredBooks.map((book) => (
      <div
        key={book.id}
        className="bg-white rounded-2xl shadow hover:shadow-lg transition flex flex-col p-3"
      >
        <img
          src={book.image}
          alt={book.title}
          className="w-full h-64 object-cover rounded-lg"
        />
        <div className="mt-3 flex flex-col flex-grow">
          <h3 className="font-semibold text-lg">{book.title}</h3>
          <p className="text-gray-600 text-sm">লেখক: {book.author}</p>
          <p className="text-gray-500 text-sm mt-1">
            মোট ডাউনলোড: {book.downloads}
          </p>

          {/* Favorite Button */}
          <button
            onClick={() =>
              isFavorite(book.id)
                ? removeFavorite(book.id)
                : addFavorite(book)
            }
            className={`mt-3 px-3 py-1 rounded-lg text-sm font-medium ${
              isFavorite(book.id)
                ? "bg-red-500 text-white"
                : "bg-blue-500 text-white"
            }`}
          >
            {isFavorite(book.id) ? "Remove Favorite" : "Add to Favorite"}
          </button>
        </div>
      </div>
    ))}
  </div>

  {filteredBooks.length === 0 && (
    <p className="text-center text-gray-500 mt-10">কোন বই পাওয়া যায়নি 😅</p>
  )}
</div>


};

export default BookStore;
