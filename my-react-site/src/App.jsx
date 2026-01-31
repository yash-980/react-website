import Navbar from "./components/Navbar";

function App() {
  return (
    <div>
      <Navbar />

      <div className="App">
        <div className="app">
          <h1>My React Website</h1>
          <p>Welcome to my React website.</p>
          <a href="tel:923128973">
            <button>Contact Us</button>
          </a>
        </div>
      </div>
    </div>
  );
}

export default App;
