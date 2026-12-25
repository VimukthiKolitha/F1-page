import "./Races.css";
import Arrow from "../../assets/icons/down-arrow.png";
import max from '../../assets/images/drivers/max.png';
import land from '../../assets/images/drivers/lan.png';
import rus from '../../assets/images/drivers/russ.png';
import { useState } from "react";
function Race() {
  const races = [
    {
      id: 1,
      venue: "Quatar GP",
      race_data: [
        { position: 1, img :max, driver: "Max Verstappen", points: 25 },
        { position: 2, img :land, driver: "Lando Norris", points: 18 },
        { position: 3, img :rus, driver: "George Russell", points: 15 },
      ],
    },
    {
      id: 2,
      venue: "Quatar GP",
      race_data: [
        { position: 1, driver: "Max Verstappen", points: 25 },
        { position: 2, driver: "Lando Norris", points: 18 },
        { position: 3, driver: "George Russell", points: 15 },
      ],
    },
    {
      id: 3,
      venue: "Quatar GP",
      race_data: [
        { position: 1, driver: "Max Verstappen", points: 25 },
        { position: 2, driver: "Lando Norris", points: 18 },
        { position: 3, driver: "George Russell", points: 15 },
      ],
    },
    {
      id: 4,
      venue: "Quatar GP",
      race_data: [
        { position: 1, driver: "Max Verstappen", points: 25 },
        { position: 2, driver: "Lando Norris", points: 18 },
        { position: 3, driver: "George Russell", points: 15 },
      ],
    },
    {
      id: 5,
      venue: "Quatar GP",
      race_data: [
        { position: 1, driver: "Max Verstappen", points: 25 },
        { position: 2, driver: "Lando Norris", points: 18 },
        { position: 3, driver: "George Russell", points: 15 },
      ],
    },
    {
      id: 6,
      venue: "Quatar GP",
      race_data: [
        { position: 1, driver: "Max Verstappen", points: 25 },
        { position: 2, driver: "Lando Norris", points: 18 },
        { position: 3, driver: "George Russell", points: 15 },
      ],
    },
    {
      id: 7,
      venue: "Quatar GP",
      race_data: [
        { position: 1, driver: "Max Verstappen", points: 25 },
        { position: 2, driver: "Lando Norris", points: 18 },
        { position: 3, driver: "George Russell", points: 15 },
      ],
    },
  ];
  const [openRace, setOpenRace] = useState(null);
  const toggleRace = (id) => {
    setOpenRace(openRace == id ? null : id);
  };
  return (
    <>
      <div className="heading-wrapper">
        <h1> Results </h1>
        <h2>Quatar GP : Lusail circuit </h2>
      </div>
      <div className="time-table-container">
        <table className="time-table">
          <thead>
            <tr>
              <th className="time-table-header">Session</th>
              <th className="time-table-header">Time</th>
            </tr>
          </thead>
          <tbody className="time-data">
            <tr>
              <td className="time-table-data">Free Practice 01</td>
              <td className="time-table-data">2026 / 11 / 25 19:30 </td>
            </tr>
            <tr>
              <td className="time-table-data">Free Practice 02</td>
              <td className="time-table-data">2026 / 11 / 25 19:30 </td>
            </tr>
            <tr>
              <td className="time-table-data">Free Practice 03</td>
              <td className="time-table-data">2026 / 11 / 25 19:30 </td>
            </tr>
            <tr>
              <td className="time-table-data">Sprint</td>
              <td className="time-table-data">2026 / 11 / 25 19:30 </td>
            </tr>
            <tr>
              <td className="time-table-data">Qualifying</td>
              <td className="time-table-data">2026 / 11 / 25 19:30 </td>
            </tr>
            <tr>
              <td className="time-table-data">Grand Prix</td>
              <td className="time-table-data">2026 / 11 / 25 19:30 </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="race-results-wrapper">
        <h1> Race Results </h1>
        <div className="all-race-container">
          {races.map((races) => (
            <div className="race-wrapper">
              <div className="race-container">
                <p className="race-name">{races.venue}</p>
                <img
                  className="collapse-btn"
                  onClick={() => toggleRace(races.id)}
                  src={Arrow}
                />
              </div>

              {openRace === races.id && (
                <div className="race-data-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Position</th>
                        <th>Driver</th>
                        <th>Points</th>
                      </tr>
                    </thead>
                      <tbody>
                        {races.race_data.map((race_data) => (
                        <tr>
                          <td>{race_data.position}</td>
                          <td><div className="driver-info"><img className="driver-ico" src={race_data.img}/>{race_data.driver}</div></td>
                          <td>{race_data.points}</td>
                        </tr>
                        ))}
                      </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
export default Race;
