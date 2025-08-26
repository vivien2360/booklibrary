import React, { useState, useEffect } from 'react';

function Wishlist() {
  const [wishlistItems, setWishlistItems] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("wishlistBooks")) || [];
    setWishlistItems(data);
  }, []);

  return (
    <div className='w-full h-full p-8 '
      style={{
          backgroundImage:
            "url('https://i.pinimg.com/736x/90/33/4c/90334c6068d0b17bb6e3354d935c72b1.jpg')",
          backgroundAttachment: "fixed",
          backgroundRepeat: "no-repeat",
        }}>
      <h1 className='text-4xl font-bold text-white text-center mb-6'>My Wishlist</h1>

      {wishlistItems.length === 0 ? (
        <p className='text-center text-lg text-gray-600 mt-4'>No books in your wishlist.</p>
      ) : (
        <div className='flex justify-center '>
        <div className='grid  grid-cols-3 w-300  gap-4'>
          {wishlistItems.map((book, index) => (
            <div key={index} className='border p-4 bg-white opacity-80 rounded shadow-md '>
              <p><strong>Book title &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;:</strong> {book.title}</p>
              <p><strong>Author Name&nbsp;&nbsp;&nbsp;&nbsp;:</strong> {book.author_name || " "}</p>
              <p><strong>Publishment&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;:</strong> {book.first_publish_year || ""}</p>
              <p><strong>Key ID&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;:</strong> {book.cover_i || ""}</p>
            
            </div>
          ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Wishlist;
