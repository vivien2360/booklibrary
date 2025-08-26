import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Books() {
    const [Books, setBooks] = useState([]);
    const [Search, setSearch] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchBooks() {
            const response = await fetch(`https://openlibrary.org/search.json?q=${Search}&limit=12&page=1`);
            const data = await response.json();
            setBooks(data.docs);
        }

        if (Search.trim() === "") {
            setBooks([]);
            return;
        }

        fetchBooks();
    }, [Search]);

 const goToWishlist = () => {
    navigate('/wishlist'); 
  };

    const Handlewishlist = (book) => {
        const existingWishlist = JSON.parse(localStorage.getItem("wishlistBooks")) || [];

        const alreadyExists = existingWishlist.some(item => item.key === book.key);
        if (!alreadyExists) {
            const updatedWishlist = [...existingWishlist, book];
            localStorage.setItem("wishlistBooks", JSON.stringify(updatedWishlist));
            alert("Book added to wishlist!");
        } else {
            alert("Book already in wishlist!");
        }
    };

    return (
        <div  className='h-fit'>            
            <div className="text-8xl text-center text-white font-bold shadow-lg sticky top-0 overflow-hidden z-50">
                <p>Book Library</p>
            </div>
            <div className='flex justify-end px-20'><button  onClick={goToWishlist} className=' w-35 h-10 rounded lg z-50 bg-white fixed'><b>wishlist</b></button></div>
            <div className='py-10 w-full flex justify-center sticky top-30 z-50'>
                <input
                    type="text"
                    onChange={(e) => setSearch(e.target.value)}
                    className='border-1 border-white w-4/5 h-10 rounded-lg bg-white px-10'
                    value={Search}
                    placeholder='Enter the book name to show the details.....'
                />
            </div>
            <div className='flex justify-center h-300 '>
                <div className='grid grid-cols-3 gap-4 w-fit h-fit'>
                    {Search.trim() === "" ? (
                        <div className="text-white text-4xl fixed left-90 top-80 flex">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-10 h-10 ">
                                <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                            </svg>

                            <b>Search the book to show the details......</b>
                        </div>
                    ) : (
                        Books.map((book, index) => (
                            <div key={index} className="gap-4 w-100 bg-amber-50 opacity-80 border-2 p-4 rounded-lg ">
                                <p><strong>Book title &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;:</strong> {book.title}</p>
                                <p><strong>Author Name&nbsp;&nbsp;&nbsp;&nbsp;:</strong> {book.author_name || " "}</p>
                                <p><strong>Publishment&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;:</strong> {book.first_publish_year || ""}</p>
                                <p><strong>Key ID&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;:</strong> {book.cover_i || ""}</p>
                                <div className='py-2'>
                                    <button
                                        onClick={() => Handlewishlist(book)}
                                        className='border-1 rounded-lg p-0.5 cursor-pointer w-20 bg-neutral-700 text-white'
                                    >
                                        <b>wishlist</b>
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

export default Books;
