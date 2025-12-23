import ReactDOM from "react-dom/client";

/* ---------- Header ---------- */
let Header = () => {
  return (
    <div className="header">
      <div className="logo">
        <img
          src="https://cdn-icons-png.flaticon.com/512/924/924514.png"
          width={80}
        />
      </div>

      <div className="nav">
        <ul>
          <li>Menu</li>
          <li>Login</li>
          <li>Orders</li>
        </ul>
      </div>
    </div>
  );
};

let Body = () => {
  return (
    <div className="body">
      <h1>Coffee Time ☕</h1>
      <h3>Freshly brewed coffee & snacks</h3>
      <h5>Popular Items</h5>

      <div className="food-items">
        <Card
          imgSrc="https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg"
          name="Cappuccino"
          type="Hot Coffee"
          place="BTM Layout"
          rating="4.5 ⭐ · 10 mins"
        />

        <Card
          imgSrc="https://images.pexels.com/photos/851555/pexels-photo-851555.jpeg"
          name="Cold Coffee"
          type="Cold Beverage"
          place="Indiranagar"
          rating="4.2 ⭐ · 8 mins"
        />

        <Card
          imgSrc="https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg"
          name="Chocolate Muffin"
          type="Bakery"
          place="Jayanagar"
          rating="4.4 ⭐ · 12 mins"
        />

        <Card
          imgSrc="https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg"
          name="Veg Sandwich"
          type="Snacks"
          place="Whitefield"
          rating="4.1 ⭐ · 15 mins"
        />
        <Card
          imgSrc="https://images.pexels.com/photos/585753/pexels-photo-585753.jpeg"
          name="Espresso"
          type="Strong Coffee"
          place="Koramangala"
          rating="4.6 ⭐ · 6 mins"
        />

        <Card
          imgSrc="https://images.pexels.com/photos/1656666/pexels-photo-1656666.jpeg"
          name="Latte"
          type="Milk Coffee"
          place="HSR Layout"
          rating="4.3 ⭐ · 9 mins"
        />

        <Card
          imgSrc="https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg"
          name="Croissant"
          type="Bakery"
          place="Malleshwaram"
          rating="4.4 ⭐ · 14 mins"
        />

        <Card
          imgSrc="https://images.pexels.com/photos/374052/pexels-photo-374052.jpeg"
          name="French Fries"
          type="Snacks"
          place="Yelahanka"
          rating="4.1 ⭐ · 12 mins"
        />

        <Card
          imgSrc="https://images.pexels.com/photos/1435895/pexels-photo-1435895.jpeg"
          name="Brownie"
          type="Dessert"
          place="Basavanagudi"
          rating="4.5 ⭐ · 10 mins"
        />

        <Card
          imgSrc="https://images.pexels.com/photos/704569/pexels-photo-704569.jpeg"
          name="Iced Mocha"
          type="Cold Coffee"
          place="Marathahalli"
          rating="4.2 ⭐ · 8 mins"
        />
      </div>
    </div>
  );
};

let Card = (props) => {
  return (
    <div className="card">
      <div className="card-img">
        <img src={props.imgSrc} width={200} />
      </div>

      <div className="card-details">
        <h2>{props.name}</h2>
        <h4>{props.rating}</h4>
        <p>{props.type}</p>
        <p>{props.place}</p>
      </div>
    </div>
  );
};

/* ---------- Footer ---------- */
let Footer = () => {
  return (
    <footer className="footer">
      <h3>Coffee Time</h3>
      <p>Your daily dose of freshness ☕</p>
      <p>© 2025 Coffee Time</p>
    </footer>
  );
};

/* ---------- App Layout ---------- */
let AppLayout = () => {
  return (
    <div>
      <Header />
      <Body />
      <Footer />
    </div>
  );
};

/* ---------- Render ---------- */
let root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout />);
