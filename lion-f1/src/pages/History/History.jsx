import "./History.css";
import Hulk from "../../assets/images/nico hulkenberg podium.jpeg";
import { useState } from "react";
function History() {
  const history = [
    {
      id: 1,
      title: "Nico Hulkenberg’s maiden F1 podium: 2025 British Grand Prix",
      date: "2026/12/27",
      img: Hulk,
      description:
        "For years, Nico Hulkenberg was F1’s nearly man. Having driven for eight teams throughout his career, he’d led laps at Brazil in 2012, before a late collision ended his shot. He also qualified on pole at the Brazilian Grand Prix in 2010, only to finish eighth, and he came close at the Korean Grand Prix in 2013 and Bahrain Grand Prix in 2014, but a podium always slipped away  sometimes by mere seconds, sometimes by cruel misfortune.",
    },
    {
      id: 2,
      title: "Nico Hulkenberg’s maiden F1 podium: 2025 British Grand Prix",
      date: "2026/12/27",
      img: Hulk,
      description:
        "For years, Nico Hulkenberg was F1’s nearly man. Having driven for eight teams throughout his career, he’d led laps at Brazil in 2012, before a late collision ended his shot. He also qualified on pole at the Brazilian Grand Prix in 2010, only to finish eighth, and he came close at the Korean Grand Prix in 2013 and Bahrain Grand Prix in 2014, but a podium always slipped away  sometimes by mere seconds, sometimes by cruel misfortune.",
    },
    {
      id: 3,
      title: "Nico Hulkenberg’s maiden F1 podium: 2025 British Grand Prix",
      date: "2026/12/27",
      img: Hulk,
      description:
        "For years, Nico Hulkenberg was F1’s nearly man. Having driven for eight teams throughout his career, he’d led laps at Brazil in 2012, before a late collision ended his shot. He also qualified on pole at the Brazilian Grand Prix in 2010, only to finish eighth, and he came close at the Korean Grand Prix in 2013 and Bahrain Grand Prix in 2014, but a podium always slipped away  sometimes by mere seconds, sometimes by cruel misfortune.",
    },
    {
      id: 4,
      title: "Nico Hulkenberg’s maiden F1 podium: 2025 British Grand Prix",
      date: "2026/12/27",
      img: Hulk,
      description:
        "For years, Nico Hulkenberg was F1’s nearly man. Having driven for eight teams throughout his career, he’d led laps at Brazil in 2012, before a late collision ended his shot. He also qualified on pole at the Brazilian Grand Prix in 2010, only to finish eighth, and he came close at the Korean Grand Prix in 2013 and Bahrain Grand Prix in 2014, but a podium always slipped away  sometimes by mere seconds, sometimes by cruel misfortune.",
    },
    {
      id: 5,
      title: "Nico Hulkenberg’s maiden F1 podium: 2025 British Grand Prix",
      date: "2026/12/27",
      img: Hulk,
      description:
        "For years, Nico Hulkenberg was F1’s nearly man. Having driven for eight teams throughout his career, he’d led laps at Brazil in 2012, before a late collision ended his shot. He also qualified on pole at the Brazilian Grand Prix in 2010, only to finish eighth, and he came close at the Korean Grand Prix in 2013 and Bahrain Grand Prix in 2014, but a podium always slipped away  sometimes by mere seconds, sometimes by cruel misfortune.",
    },
    {
      id: 6,
      title: "Nico Hulkenberg’s maiden F1 podium: 2025 British Grand Prix",
      date: "2026/12/27",
      img: Hulk,
      description:
        "For years, Nico Hulkenberg was F1’s nearly man. Having driven for eight teams throughout his career, he’d led laps at Brazil in 2012, before a late collision ended his shot. He also qualified on pole at the Brazilian Grand Prix in 2010, only to finish eighth, and he came close at the Korean Grand Prix in 2013 and Bahrain Grand Prix in 2014, but a podium always slipped away  sometimes by mere seconds, sometimes by cruel misfortune.",
    },
    {
      id: 7,
      title: "Nico Hulkenberg’s maiden F1 podium: 2025 British Grand Prix",
      date: "2026/12/27",
      img: Hulk,
      description:
        "For years, Nico Hulkenberg was F1’s nearly man. Having driven for eight teams throughout his career, he’d led laps at Brazil in 2012, before a late collision ended his shot. He also qualified on pole at the Brazilian Grand Prix in 2010, only to finish eighth, and he came close at the Korean Grand Prix in 2013 and Bahrain Grand Prix in 2014, but a podium always slipped away  sometimes by mere seconds, sometimes by cruel misfortune.",
    },
    {
      id: 8,
      title: "Nico Hulkenberg’s maiden F1 podium: 2025 British Grand Prix",
      date: "2026/12/27",
      img: Hulk,
      description:
        "For years, Nico Hulkenberg was F1’s nearly man. Having driven for eight teams throughout his career, he’d led laps at Brazil in 2012, before a late collision ended his shot. He also qualified on pole at the Brazilian Grand Prix in 2010, only to finish eighth, and he came close at the Korean Grand Prix in 2013 and Bahrain Grand Prix in 2014, but a podium always slipped away  sometimes by mere seconds, sometimes by cruel misfortune.",
    },
    {
      id: 9,
      title: "Nico Hulkenberg’s maiden F1 podium: 2025 British Grand Prix",
      date: "2026/12/27",
      img: Hulk,
      description:
        "For years, Nico Hulkenberg was F1’s nearly man. Having driven for eight teams throughout his career, he’d led laps at Brazil in 2012, before a late collision ended his shot. He also qualified on pole at the Brazilian Grand Prix in 2010, only to finish eighth, and he came close at the Korean Grand Prix in 2013 and Bahrain Grand Prix in 2014, but a podium always slipped away  sometimes by mere seconds, sometimes by cruel misfortune.",
    },
    {
      id: 10,
      title: "Nico Hulkenberg’s maiden F1 podium: 2025 British Grand Prix",
      date: "2026/12/27",
      img: Hulk,
      description:
        "For years, Nico Hulkenberg was F1’s nearly man. Having driven for eight teams throughout his career, he’d led laps at Brazil in 2012, before a late collision ended his shot. He also qualified on pole at the Brazilian Grand Prix in 2010, only to finish eighth, and he came close at the Korean Grand Prix in 2013 and Bahrain Grand Prix in 2014, but a podium always slipped away  sometimes by mere seconds, sometimes by cruel misfortune.",
    },
  ];

  const [visibleBlogs, setVisibleBlogs] = useState(6);
  const [openBlog, setOpenBlog] = useState(null);

  console.log(openBlog);

  return (
    <>
      <div className="heading-wrapper">
        <h1>History</h1>
      </div>
      <div className="blog-container">
        {history.slice(0, visibleBlogs).map((history) => (
          <div
            key={history.id}
            className="blog-wrapper"
            onClick={() => {
              setOpenBlog(history);
            }}
          >
            <h3 className="blog-data">{history.title}</h3>
            <p className="blog-data">{history.date}</p>
            <img src={history.img} />
          </div>
        ))}
      </div>
      {openBlog && (
        <div className="blog-popup-wrapper">
          <div className="blog-popup">
            <span className="close-btn" onClick={() => setOpenBlog(null)}>
              &times; close
            </span>
            <div className="popup-inner">
              <h2 className="blog-data">{openBlog.title}</h2>
              <p className="blog-data">{openBlog.date}</p>
              <img src={openBlog.img} />
              <p className="blog-data">{openBlog.description}</p>
            </div>
          </div>
        </div>
      )}
      {visibleBlogs < history.length ? (
        <h3
          className="collaps"
          onClick={() => {
            setVisibleBlogs(visibleBlogs + 6);
          }}
        >
          Load more ⬇
        </h3>
      ) : (
        <h3
          className="collaps"
          onClick={() => {
            setVisibleBlogs(6);
          }}
        >
          See less ⬆
        </h3>
      )}
    </>
  );
}
export default History;
