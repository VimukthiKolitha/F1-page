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
                <div class className="home-intro-text">
                    <p className='Home-race-intro-1'>Your ultimate destination for everything</p>
                    <p className='Home-race-intro-2'>Formula 1 .</p>
                    <p className="home-intro-desc">
                        Stay up to date with the latest race schedules, championship standings,
                        driver statistics, and legendary moments from F1 history. Enjoy hilarious
                        F1 memes, relive unforgettable races, and experience the thrill of
                        motorsport all in one place!
                    </p>
                </div>
            </div>
        </>
    )
}
export default Home