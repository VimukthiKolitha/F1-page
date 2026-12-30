import { NavLink } from "react-router-dom";
function Navbar(){
    return(
        <>
            <nav>
                <div>
                    <NavLink to='/'>
                        Championship
                    </NavLink>
                    <NavLink to='/Meme'>
                        Meme
                    </NavLink>
                    <NavLink to='/Results'>
                        Results
                    </NavLink>
                    <NavLink to='/TimeTable'>
                        TimeTable
                    </NavLink>
                    <NavLink to='/Blog'>
                        Blog
                    </NavLink>
                </div>
            </nav>
        </>
    )
}
export default Navbar;