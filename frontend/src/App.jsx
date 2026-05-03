import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminInventory from "./pages/AdminInventory";
import Create from "./pages/AdminInventoryCreate";
import Edit from "./pages/AdminInventoryEdit";
import Details from "./pages/AdminInventoryDetails";
import Gallery from "./pages/Gallery";
import Favorites from "./pages/Favorites";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AdminInventory />} />
        <Route path="/create" element={<Create />} />
        <Route path="/edit/:id" element={<Edit />} />
        <Route path="/details/:id" element={<Details />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </BrowserRouter>
  );
}