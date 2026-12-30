import "./Championship.css";
import Flag from "../assets/images/flags/itali.png";
function Championship() {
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
      <h1>Championship</h1>

      <div>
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
            {driver.map((driver) => (
              <tr>
                <td>{driver.id}</td>
                <td>{driver.name}</td>
                <td>{driver.team}</td>
                <td><img className="img-icon" src={driver.flag} alt="Flag"/></td>
                <td>{driver.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
export default Championship;
