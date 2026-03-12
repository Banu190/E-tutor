function Header () {
    return (
        <div className="topbar">
            <div  className="container topbar-inner">
                <div className="topbar-left">
                    <a href="#">Home</a>
                    <a href="#">Courses</a>
                    <a href="#">About</a>
                    <a href="#">Contact</a>
                    <a href="#">Become an Instructor</a>
                </div>

                <div className="topbar-right">
                    <span>USD</span>
                    <span>English</span>
                </div>
            </div>
        </div>
    )
}

export default Header