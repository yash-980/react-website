import "./Navbar.css";
import okk from "../assets/okk.jpg";


// clerk signup signin and logout button imported
//import { Link } from "react-router-dom";
import { SignedIn , SignedOut, SignInButton, SignUpButton } from "@clerk/clerk-react";
import LogoutButton from "./LogoutButton";
function Navbar() {
    return (
        <nav className="navbar">
            <div className="navlogo" >
                <a href="App.jsx">
                    <img src={okk} alt="website logo" className="logo" />
                    </a>
            </div>

            <ul className="navlink">
                <a href="#" className="navitem"><li>Home</li></a>
                <a href="#" className="navitem"><li>About Us</li></a>
                <a href="#" className="navitem"><li>Services</li></a>
                <a href="#" className="navitem"><li>Portfolio</li></a>
                <a href="#" className="navitem"><li>Contact Us</li></a>
                 <div style={{ display: "flex", gap: 12 }}>
        {/* When user is not login */}
        <SignedOut>
          <SignInButton >
            <button className="btn btn-success">Sign In</button>
          </SignInButton>

          <SignUpButton mode="modal">
            <button className="btn btn-primary">Sign Up</button>
          </SignUpButton>
        </SignedOut>

        {/* When user login */}
        <SignedIn>
           <LogoutButton /> 
        </SignedIn>
      </div>

            </ul>

        </nav>
    );
}

export default Navbar;