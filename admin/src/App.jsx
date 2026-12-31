import { Route, Routes, BrowserRouter } from "react-router-dom";
import Blog from "./Blog/BlogWrite.jsx";
import Meme from "./Meme/Meme.jsx";
import Championship from "./Championship/Championship.jsx";
import Results from "./Results/PastRaceResults.jsx";
import TimeTable from "./TimeTable/RaceTimeTable.jsx";
import Navbar from "./Layout/Navbar.jsx";
import './App.css';
function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Championship />} />
            <Route path="/Meme" element={<Meme />} />
            <Route path="/Results" element={<Results />} />
            <Route path="/TimeTable" element={<TimeTable />} />
            <Route path="/Blog" element={<Blog />} />
          </Routes>
        </div>
      </BrowserRouter>
    </>
  );
}
export default App;
