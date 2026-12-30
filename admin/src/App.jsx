import { Route, Routes, BrowserRouter } from "react-router-dom";
import Blog from "./Blog/BlogWrite.jsx";
import Meme from "./Meme/Meme.jsx";
import Championship from "./Championship/Championship.jsx";
import Results from "./Results/PastRaceResults.jsx";
import TimeTable from "./TimeTable/RaceTimeTable.jsx";
import Navbar from "./Layout/Navbar.jsx";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Championship/>} />
          <Route path="/Meme" element={<Meme/>} />
          <Route path="/Results" element={<Results/>} />
          <Route path="/TimeTable" element={<TimeTable/>} />
          <Route path="/Blog" element={<Blog/>} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
export default App;
