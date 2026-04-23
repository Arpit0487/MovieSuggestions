import "./css/App.css";
import HomePage from "./Pages/HomePage";
import Favorites from "./Pages/Favorites";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/navBar";
import { MovieProvider } from "./contexts/MovieContext";

function App() {
  return (
    <MovieProvider>
      <NavBar/>

      <main className="mainContent">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/Favorites" element={<Favorites />} />
        </Routes>
      </main>
    </MovieProvider>
  );
}

export default App;
