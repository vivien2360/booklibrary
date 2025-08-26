import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Books from '/components/Books';
import Wishlist from '/components/Wishlist';

function App() {
  return (
    <BrowserRouter>
      <div
        className="bg-cover min-h-screen w-full bg-center"
        style={{
          backgroundImage:
            "url('https://i.pinimg.com/736x/90/33/4c/90334c6068d0b17bb6e3354d935c72b1.jpg')",
          backgroundAttachment: "fixed",
          backgroundRepeat: "no-repeat",
        }}
      >
        <Routes>
          <Route path="/" element={<Books />} />
          <Route path="/wishlist" element={<Wishlist />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
