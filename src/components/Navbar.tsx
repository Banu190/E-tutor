import { useState } from "react";
import { FiSearch, FiHeart, FiShoppingCart, FiBell } from "react-icons/fi";
function Navbar (){
    const [menuOpen, setMenuOpen]=useState(false);
    return (
        <nav className="navbar">
            <div className="container navbar-inner">
                <div className="navbar-left">
                    <button className="menu-toggle" onClick={()=> setMenuOpen (!menuOpen)}>
                        ☰
                    </button>
                    <div className="logo">E-tutor</div>
                </div>
                <div className="search-area">
                    <button className="browse-bth">Browse</button>
                    <div className="search-box">
                        <FiSearch className="search-icon" />

                    <input type="text" className="search-input" placeholder="What do you want learn.." />
    
                </div>
                </div>
                <div className="nav-actions">
                    <div className="nav-icons">
                        <FiHeart  />{" "}{" "}
                        <FiShoppingCart />{" "}{" "}
                        <FiBell />
                    </div>
                    <button className="create-bth">Create account</button>
                    <button className="create-bth">Sign In</button>
                </div>
            </div>
            {menuOpen && (
                <div className="mobile menu">
                    <a href="#">Home</a>
                    <a href="#">Courses</a>
                    <a href="#">About</a>
                    <a href="#">Contact</a>
                    <a href="#">Become an Instructor</a>
                    <div className="mobile-menu-actions">
                        <button className="create-bth">Create account</button>
                        <button className="create-bth">Sign In</button>
                    </div>
                </div>
            )}
        </nav>

    ) 
}
export default Navbar