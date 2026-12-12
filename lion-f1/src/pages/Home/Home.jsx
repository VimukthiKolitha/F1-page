import './Home.css'
import UAE from '../../assets/images/flags/UAE.png'
import MainHome from '../../assets/images/Max Verstappen Powered By Honda GIF by Honda Racing F1.gif'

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
                <div className='div-text'>
                    <h1 className='Home-race-intro'>Your ultimate destination for everything Formula One .</h1>
                    <p className='Home-race-intro-sub'>Stay up to date with everything happening in the world of Formula 1. Explore the latest race schedules, upcoming Grand Prix events, championship standings, driver profiles, and team performances throughout the season. Discover detailed statistics, relive iconic moments from F1 history, and explore the legendary rivalries that have shaped the sport. Whether you're following the battle for the championship, looking for the latest motorsport updates, or simply enjoying hilarious F1 memes, this is your ultimate destination to experience the excitement, passion, and adrenaline of Formula 1 - all in one place!</p>
                </div>
            </div>
        </>
    )
}
export default Home