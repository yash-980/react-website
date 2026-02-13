import { SignedIn, SignedOut } from "@clerk/clerk-react";
export default function Dashboard() {
        return (
      <div style={{padding:40}}>
        <SignedIn>
           <div className="App">
          <div className="app">
            <h1>Authenticate Our Self To Enter The World Of Coding!</h1>
            <p className="text-light">Welcome To My Coding World !!</p>
            <a href="tel:923128973">
              <button className="text-center">Contact Us</button>
            </a>
          </div>
        </div> 
       
        </SignedIn>
 
        <SignedOut>
          <h1 className="text-center text-black">Sign In To Access</h1>
        </SignedOut>
      </div>
        );
}