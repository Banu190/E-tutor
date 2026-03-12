import heroImg from "../assets/hero.jpg"
function Hero () {
    return (
        <section className="hero">
            <div className="container hero-inner">
                <div className="hero-text">
                    <h1>Learn with expert anytime anywhere</h1>
                    <p>
                        Our mision is to help people to find the best course online and learn with expert anytime, anywhere.
                    </p>
                    <button className="hero-bth">
                        Create Account
                    </button>
                </div>
                <div className="hero-image">
                    <img src={heroImg} alt="student" />
                </div>
            </div>
        </section>
    )
}
export default Hero