import './Home.css'
import UAE from '../../assets/images/flags/UAE.png'
import MainHome from '../../assets/images/Max Verstappen Powered By Honda GIF by Honda Racing F1.gif'
import kimi from '../../assets/images/drivers/kimi.png'
import mers from '../../assets/images/team/mer_logo.png'
import italy from '../../assets/images/flags/itali.png'

function Home() {
    return(
        <>
            <div className='race-countdown'>
                <img src= {UAE} alt='Flag' className="countdown-bg"/>
                <p className="Head-text-1">Next race</p>
                <p className="race-subtext">starts in <a className="race-timer">: 2D : 23H : 20Min</a> </p>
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
                <h1 className='driver-championship '>Driver championship standings</h1>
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
                        <tr className='table-row'>
                            <td className='number'>01</td>
                            <td><div className="driver-info"><img className = 'driver-img' src={kimi}/><span>Kimi Antonelli</span></div></td>
                            <td><div className="team-info"><img className = 'driver-img' src={mers}/><span>Mercedes</span></div></td>
                            <td><img className = 'driver-img' src={italy}/></td>
                            <td className='points'>410</td>
                        </tr>
                    </tbody>
                    
                </table>
            </div>
        </>
    )
}
export default Home