import "./Meme.css";
import meme from "../../assets/meme.jpeg";
function Meme() {
  const memes = [
    {
      id: 1,
      credit: "F1 meme page",
      date: "2027/07/01",
      Description: "Hellow world !",
      img: { meme },
    },
    {
      id: 1,
      credit: "F1 meme page",
       date: "2027/07/01",
      Description: "Hellow world !",
      img: { meme },
    },
    {
      id: 1,
      credit: "F1 meme page",
       date: "2027/07/01",
      Description: "Hellow world !",
      img: { meme },
    },
  ];
  return (
    <>
      <div className="heading-wrapper">
        <h1>Memes</h1>
      </div>
      <div className="meme-container">
        <div className="meme-wrapper">
        <div className="meme-details">
            <p className="credit">Creadit:</p>
            <p className="date">Date:</p>   
        </div>
            <p className="description">Description</p>
        <img className="meme-img" src={meme} alt="meme" />
      </div>
      </div>
    </>
  );
}
export default Meme;
