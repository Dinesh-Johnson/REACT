import ReactDOM from "react-dom/client";

const Navbar = () => {
  return (
    <div>
      <h1 style={{ color: "green" }}>My React Website</h1>
    </div>
  );
};

const Home = () => {
  return (
    <div>
      <h2>Home</h2>
      <p>This is the home page.</p>
    </div>
  );
};

const Services = () => {
  return (
    <div>
      <h2>Services</h2>
      <p>We provide web development services.</p>
    </div>
  );
};

const Contact = () => {
  return (
    <div>
      <h3>Contact Us</h3>
      <p>Email: contact@react.com</p>
    </div>
  );
};

const App = () => {
  return (
    <div>
      <Navbar />
      <Home />
      <Services />
      <Contact />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
