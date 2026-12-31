import './Navbar.css'
import logo from '../assets/logo.png'
import { NavLink } from "react-router-dom";
function Navbar(){
    return(
        <>
        <div className='side-container'>
            <h1 className='sidebar'><img className='sidebar-logo' src={logo}/> Admin</h1>

             <nav className="sidebar-nav">
                    <NavLink to='/'>
                    <div className='nav-container'>Championship</div>
                       
                    </NavLink>
                    <NavLink to='/Meme'>
                        <div className='nav-container'>Meme</div>
                    </NavLink>
                    <NavLink to='/Results'>
                        <div className='nav-container'>Results</div>
                    </NavLink>
                    <NavLink to='/TimeTable'>
                        <div className='nav-container'>TimeTable</div>
                    </NavLink>
                    <NavLink to='/Blog'>
                        <div className='nav-container'>Blog</div>
                    </NavLink>
            </nav>
             </div>
           
        </>
    )
}
export default Navbar;