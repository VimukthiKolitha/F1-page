import './Home.css'
import UAE from '../../assets/images/flags/UAE.png'
import MainHome from '../../assets/images/Max Verstappen Powered By Honda GIF by Honda Racing F1.gif'
import kimi from '../../assets/images/drivers/kimi.png'
import mers from '../../assets/images/team/mer_logo.png'
import italy from '../../assets/images/flags/itali.png'
import logo from '../../assets/logo.png'
import { useState } from 'react'

function Home() {
    const team = [
        { id: 1, name: "Mercedes", points: "750"},
        { id: 2, name: "Mercedes", points: "750"},
        { id: 3, name: "Mercedes", points: "750"}
    ]
    const driver = [
    { id: 1, name: "Kimi Antonelli", team: "Mercedes", points: 410 },
    { id: 2, name: "Max Verstappen", team: "Red Bull", points: 350 },
    { id: 3, name: "Lewis Hamilton", team: "Ferrari", points: 280 },
    { id: 4, name: "Kimi Antonelli", team: "Mercedes", points: 410 },
    { id: 5, name: "Max Verstappen", team: "Red Bull", points: 350 },
    { id: 6, name: "Lewis Hamilton", team: "Ferrari", points: 280 },
    { id: 7, name: "Kimi Antonelli", team: "Mercedes", points: 410 },
    { id: 8, name: "Max Verstappen", team: "Red Bull", points: 350 },
    { id: 9, name: "Lewis Hamilton", team: "Ferrari", points: 280 },
    { id: 10, name: "Kimi Antonelli", team: "Mercedes", points: 410 },
    { id: 12, name: "Max Verstappen", team: "Red Bull", points: 350 },
    { id: 13, name: "Lewis Hamilton", team: "Ferrari", points: 280 },
    { id: 14, name: "Kimi Antonelli", team: "Mercedes", points: 410 },
    { id: 15, name: "Max Verstappen", team: "Red Bull", points: 350 },
    { id: 16, name: "Lewis Hamilton", team: "Ferrari", points: 280 },
    { id: 17, name: "Kimi Antonelli", team: "Mercedes", points: 410 },
    { id: 18, name: "Max Verstappen", team: "Red Bull", points: 350 },
    { id: 19, name: "Lewis Hamilton", team: "Ferrari", points: 280 },
    ]
    
    const [visibleDrivers,setVisibleDrivers] = useState(10)

    return(
        <>
            <div className='race-countdown'>
                <img src= {UAE} alt='Flag' className="countdown-bg"/>
                <p className="Head-text-1">Next race</p>
                <p className="race-subtext">starts in <a>: 2D : 23H : 20Min</a> </p>
                <p className='race-circuit'>Abu dhabi GP : Yas marina circuit</p>
            </div>
            <div className='home-intro'>
                <img src={MainHome} alt='Home' className='home-img'/>
                <div class className="home-intro-text">
                    <p className='Home-race-intro-1'>Your ultimate destination for everything</p>
                    <p className='Home-race-intro-2'>Formula One .</p>
                    <p className="home-intro-desc">
                        Stay up to date with the latest race schedules, championship standings,
                        driver statistics, and legendary moments from F1 history. Enjoy hilarious
                        F1 memes, and experience the thrill of
                        motorsport all in one place!
                    </p>
                </div>
            </div>
            <div>
                <h1 className='championship'>Driver championship standings</h1>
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
                        {driver.slice(0, visibleDrivers).map((driver) => (
                        <tr className='table-row'>
                            <td className='number'>{driver.id}</td>
                            <td><div className="driver-info"><img className = 'img-ico' src={kimi}/><span>{driver.name}</span></div></td>
                            <td><div className="team-info"><img className = 'img-ico' src={mers}/><span>{driver.team}</span></div></td>
                            <td><img className = 'img-ico' src={italy}/></td>
                            <td className='number'>{driver.points}</td>
                        </tr>
                        ))}
                    </tbody>
                    
                </table>
                {visibleDrivers < driver.length ? (
                    <h3  className='collaps' onClick={() => setVisibleDrivers(visibleDrivers + 10)}>Load more ⬇</h3>
                )
                :(
                    <h3 className='collaps' onClick={() => setVisibleDrivers(10)}>See less ⬆</h3>
                )}
            </div>
            <div>
                <h1 className='championship'>Constructor championship standings</h1>
                <table>
                    <thead>
                        <tr>
                            <th>Possition</th>
                            <th>Team</th>
                            <th>Points</th>
                        </tr>
                    </thead>
                    <tbody>
                            { team.map((team) => (
                            <tr className='table-row'>
                                <td className='number'>{team.id}</td>
                                <td><div className="team-info"><img className = 'img-team' src={mers}/><span>{team.name}</span></div></td>
                                <td className='number'>{team.points}</td>
                            </tr>
                            ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}
export default Home