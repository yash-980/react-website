import "./Navbar.css";
import okk from "../assets/okk.jpg";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="navlogo" >
                    <img src={okk} alt="website logo" className="logo" />
            </div>

            <ul className="navlink">
                <a href="#"  className="navitem"><li>Home</li></a>
                <a href="#" className="navitem"><li>About Us</li></a>
                <a href="#" className="navitem"><li>Services</li></a>
                <a href="#" className="navitem"><li>Portfolio</li></a>
                <a href="#" className="navitem"><li>Contact Us</li></a>


            </ul>

        </nav>
    );
}

export default Navbar;