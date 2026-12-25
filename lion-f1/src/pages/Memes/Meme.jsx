import "./Meme.css";
import meme from "../../assets/meme.jpeg";
function Meme() {
  const memes = [
    {
      id: 1,
      credit: "F1 meme page",
      date: "2027/07/01",
      Description: "Hellow world !",
      img: meme,
    },
    {
      id: 1,
      credit: "F1 meme page",
      date: "2027/07/01",
      Description: "Hellow world !",
      img: meme,
    },
    {
      id: 1,
      credit: "F1 meme page",
      date: "2027/07/01",
      Description: "Hellow world !",
      img: meme,
    },
  ];
  return (
    <>
      <div className="heading-wrapper">
        <h1>Memes</h1>
      </div>
      {memes.map((memes) => (
        <div className="meme-container">
          <div className="meme-wrapper">
            <div className="meme-details">
              <p className="credit">Creadit: {memes.credit}</p>
              <p className="date">Posted: {memes.date}</p>
            </div>
            <p className="description">{memes.Description}</p>
            <img className="meme-img" src={memes.img} alt="meme" />
          </div>
        </div>
      ))}
    </>
  );
}
export default Meme;
