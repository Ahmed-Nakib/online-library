import { useFavorites } from "../context/FavoriteContext";

const FavoritesPage = () => {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-center">⭐ Favorite Books</h2>
      {favorites.length === 0 ? (
       <div className="my-40">
         <p className="text-center text-gray-500">কোনো Favorite করা হয়নি 😅</p>
       </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {favorites.map((book) => (
            <div
              key={book.id}
              className="bg-white shadow-lg rounded-lg p-4 hover:scale-105 transform transition"
            >
              <img src={book.image} alt={book.title} className="w-full h-48 object-cover rounded" />
              <h3 className="text-lg font-bold mt-2">{book.title}</h3>
              <p className="text-gray-500">{book.author}</p>
              <p className="text-gray-400 text-sm">Downloads: {book.downloads}</p>
              <button
                onClick={() => removeFavorite(book.id)}
                className="mt-3 px-4 py-2 bg-red-500 text-white rounded"
              >
                ❌ Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;
