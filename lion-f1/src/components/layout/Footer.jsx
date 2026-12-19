import './Footer.css'
import Logo from '../../assets/logo.png'

function Footer() {
    const year = new Date().getFullYear()

    const explore = [
        { label: 'Home', href: '/' },
        { label: 'Race Schedule', href: '/schedule' },
        { label: 'Standings', href: '/standings' },
        { label: 'Drivers', href: '/drivers' },
        { label: 'Teams', href: '/teams' },
    ]

    const more = [
        { label: 'F1 History', href: '/history' },
        { label: 'Memes', href: '/memes' },
        { label: 'Statistics', href: '/stats' },
        { label: 'About', href: '/about' },
    ]

    return (
        <footer className="footer-container">
            <div className="footer-top">
                <div className="footer-brand">
                    <img className="logo-img" src={Logo} alt="Logo" />
                    <p className="tagline">Beyond the Finish Line.</p>
                    <p className="footer-desc">
                        Race schedules, championship standings, driver stats and
                        legendary moments, all in one place.
                    </p>
                </div>

                <div className="footer-col">
                    <h4 className="footer-heading">Explore</h4>
                    <ul>
                        {explore.map((item) => (
                            <li key={item.label}>
                                <a href={item.href}>{item.label}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="footer-col">
                    <h4 className="footer-heading">More</h4>
                    <ul>
                        {more.map((item) => (
                            <li key={item.label}>
                                <a href={item.href}>{item.label}</a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© {year} All rights reserved.</p>
                <p>
                    Unofficial fan site. Not affiliated with Formula 1, the FIA or any team.
                </p>
            </div>
        </footer>
    )
}

export default Footer