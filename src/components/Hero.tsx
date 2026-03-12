import heroImg from "../assets/hero.jpg"
function Hero () {
    return (
        <section className="bg-white pt-16">
            <div className="container mx-auto grid items-center gap-10 lg:grid-cols-2">
                <div >
                    <h1 className="mb-6 text-4xl font-bold leding-tight text-[#1D2026] lg:text-6xl">Learn with expert anytime anywhere</h1>
                    <p className="mb-8 max-w-md text-gray-500">
                        Our mision is to help people to find the best course online and learn with expert anytime, anywhere.
                    </p>
                    <button className="bg-[FF6636] px-6 py-3 font-semibold text-white">
                        Create Account
                    </button>
                </div>
                <div className="hidden lg:block">
                    <img src={heroImg} alt="student learning" />
                </div>
            </div>
        </section>
    )
}
export default Hero