function Header () {
    return (
        <div className="bg-[#1D2026] text white">
            <div  className="container mx-auto flex items-center justify-between py-2">
                <div className="hidden items-center gap-6 text-sm text-gray-300 lg:flex">
                    <a href="#">Home</a>
                    <a href="#">Courses</a>
                    <a href="#">About</a>
                    <a href="#">Contact</a>
                    <a href="#">Become an Instructor</a>
                </div>

                <div className="ml-auto flex items-center gap-9 text-sm text-gray-300">
                    <span>USD</span>
                    <span>English</span>
                </div>
            </div>
        </div>
    )
}

export default Header