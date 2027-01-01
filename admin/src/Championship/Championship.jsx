import "./Championship.css";
import Flag from "../assets/images/flags/itali.png";
import { useState } from "react";
function Championship() {
  const [openAddDriver, setOpenAddDriver] = useState(false);

  const team = [
    { id: 1, name: "Mercedes", points: "750" },
    { id: 2, name: "Mercedes", points: "750" },
    { id: 3, name: "Mercedes", points: "750" },
  ];
  const driver = [
    {
      id: 1,
      name: "Kimi Antonelli",
      flag: Flag,
      team: "Mercedes",
      points: 410,
    },
    {
      id: 2,
      name: "Max Verstappen",
      flag: Flag,
      team: "Red Bull",
      points: 350,
    },
    { id: 3, name: "Lewis Hamilton", flag: Flag, team: "Ferrari", points: 280 },
    {
      id: 4,
      name: "Kimi Antonelli",
      flag: Flag,
      team: "Mercedes",
      points: 410,
    },
    {
      id: 5,
      name: "Max Verstappen",
      flag: Flag,
      team: "Red Bull",
      points: 350,
    },
    { id: 6, name: "Lewis Hamilton", flag: Flag, team: "Ferrari", points: 280 },
    {
      id: 7,
      name: "Kimi Antonelli",
      flag: Flag,
      team: "Mercedes",
      points: 410,
    },
    {
      id: 8,
      name: "Max Verstappen",
      flag: Flag,
      team: "Red Bull",
      points: 350,
    },
    { id: 9, name: "Lewis Hamilton", flag: Flag, team: "Ferrari", points: 280 },
    {
      id: 10,
      name: "Kimi Antonelli",
      flag: Flag,
      team: "Mercedes",
      points: 410,
    },
    {
      id: 12,
      name: "Max Verstappen",
      flag: Flag,
      team: "Red Bull",
      points: 350,
    },
    {
      id: 13,
      name: "Lewis Hamilton",
      flag: Flag,
      team: "Ferrari",
      points: 280,
    },
    {
      id: 14,
      name: "Kimi Antonelli",
      flag: Flag,
      team: "Mercedes",
      points: 410,
    },
    {
      id: 15,
      name: "Max Verstappen",
      flag: Flag,
      team: "Red Bull",
      points: 350,
    },
    {
      id: 16,
      name: "Lewis Hamilton",
      flag: Flag,
      team: "Ferrari",
      points: 280,
    },
    {
      id: 17,
      name: "Kimi Antonelli",
      flag: Flag,
      team: "Mercedes",
      points: 410,
    },
    {
      id: 18,
      name: "Max Verstappen",
      flag: Flag,
      team: "Red Bull",
      points: 350,
    },
    {
      id: 19,
      name: "Lewis Hamilton",
      flag: Flag,
      team: "Ferrari",
      points: 280,
    },
  ];
  return (
    <>
      <div className="btn-container">
        <button className="btn-add" onClick={() => setOpenAddDriver(true)}>
          ➕ Add Driver
        </button>
        <button className="btn-update"> 📝 Points Update</button>
      </div>

      <h1>Driver Championship</h1>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Driver</th>
              <th>Team</th>
              <th>Nationality</th>
              <th>Points</th>
            </tr>
          </thead>
          <tbody>
            {driver.map((driver, index) => (
              <tr  key={driver.id}>
                <td>{index + 1}</td>
                <td>{driver.name}</td>
                <td>{driver.team}</td>
                <td>
                  <img className="img-icon" src={driver.flag} alt="Flag" />
                </td>
                <td>{driver.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h1>Constructor Championship</h1>
      <div>
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Team</th>
              <th>Points</th>
            </tr>
          </thead>
          <tbody>
            {team.map((team, index) => (
              <tr key={team.id}>
                <td>{index + 1}</td>
                <td>{team.name}</td>
                <td>{team.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {openAddDriver && (
        <div className="add-form">
          <h2>Drivers form</h2>
          <label>First name :</label>
          <input placeholder="Enter driver first name" />
          <label>Last name :</label>
          <input placeholder="Enter driver last name" />
          <label>Select team :</label>
          <select>
            <option value="">Please choose an option</option>
            <option value="Cadillac">Cadillac</option>
            <option value="Haas">Haas</option>
            <option value="Alpine">Alpine</option>
            <option value="Audi">Audi</option>
            <option value="Racing Bulls">Racing Bulls</option>
            <option value="Austin Martin">Austin Martin</option>
            <option value="Mclaren">Mclaren</option>
            <option value="Mercedes">Mercedes</option>
            <option value="Ferrari">Ferrari</option>
            <option value="Red Bull">Red Bull</option>
          </select>
          <label>Select nationality :</label>
          <select>
             <option value="">Please choose an option</option>
            <option value='arg'>Argentina 🇦🇷</option>
            <option value='austri'>Austria 🇦🇹</option>
            <option value='aus'>Australia 🇦🇺</option>
            <option value='bul'>Bulgaria 🇧🇬</option>
            <option value='braz'>Brazil 🇧🇷</option>
            <option value='bel'>Belgium 🇧🇪</option>
            <option value='can'>Canada 🇨🇦</option>
            <option value='col'>Colombia 🇨🇴</option>
            <option value='fin'>Finland 🇫🇮</option>
            <option value='fran'>France 🇫🇷</option>
            <option value='ger'>Germany 🇩🇪</option>
            <option value='hun'>Hungary 🇭🇺</option>
            <option value='ita'>Italy 🇮🇹</option>
            <option value='ire'>Ireland 🇮🇪</option>
            <option value='ind'>India 🇮🇳</option>
            <option value='jap'>Japan 🇯🇵</option>
            <option value='jam'>Jamaica 🇯🇲</option>
            <option value='mex'>Mexico 🇲🇽</option>
            <option value='mon'>Monaco 🇲🇨</option>
            <option value='nor'>Norway 🇳🇴</option>
            <option value='ned'>Netherlands 🇳🇱</option>
            <option value='new'>new zealand 🇳🇿</option>
            <option value='pol'>Poland 🇵🇱</option>
            <option value='por'>portugal 🇵🇹</option>
            <option value='par'>Paraguay 🇵🇾</option>
            <option value='spain'>Spain 🇪🇸</option>
            <option value='swe'>Sweden 🇸🇪</option>
            <option value='lan'>Sri lanka 🇱🇰</option>
            <option value='thai'>Thailand 🇹🇭</option>
            <option value='UK'>United Kingdom 🇬🇧</option>
            <option value='US'>United States 🇺🇸</option>
          </select>
        </div>
      )}
    </>
  );
}
export default Championship;
