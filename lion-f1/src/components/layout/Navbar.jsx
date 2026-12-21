import { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import './Navbar.css'

function Navbar(){
    const [Active,setactive] = 'false'
    return(
        <nav className="navbar-container">

            <div className="navbar-glass">
            <NavLink to='/'>
                Home
            </NavLink>
            <NavLink to='/Races'>
                Results
            </NavLink>
            <NavLink to='/History'>
                History
            </NavLink>
            <NavLink to='/Meme'>
                Memes
            </NavLink>
            <NavLink to='/Feedback'>
                Feedback
            </NavLink>
            </div>
         
        </nav>
    )
}
export default Navbar;