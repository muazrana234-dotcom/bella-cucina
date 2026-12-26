import React, { useState } from "react";
import {
  ArrowRight, ArrowUpRight, Menu as MenuIcon, X, Leaf, ChefHat,
  Heart, Clock3, MapPin, Phone, Mail, Instagram, Facebook, Youtube,
  Star, CalendarDays
} from "lucide-react";

const dishes = [
  {
    name: "Margherita Pizza",
    category: "Pizza",
    price: "$14.99",
    description: "San Marzano tomato, fresh mozzarella, basil.",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Alfredo Pasta",
    category: "Pasta",
    price: "$16.99",
    description: "Silky parmesan cream sauce and fresh herbs.",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Grilled Ribeye",
    category: "Main Course",
    price: "$24.99",
    description: "Herb butter, roasted garlic and seasonal greens.",
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Classic Caesar",
    category: "Salads",
    price: "$13.99",
    description: "Crisp romaine, parmesan and house-made dressing.",
    image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Truffle Mushroom Pizza",
    category: "Pizza",
    price: "$18.50",
    description: "Wild mushrooms, mozzarella and truffle oil.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Penne Arrabbiata",
    category: "Pasta",
    price: "$15.50",
    description: "Tomato, garlic, chilli and a little parmesan.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85"
  }
];

const gallery = [
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=85"
];

const categories = ["All", "Pizza", "Pasta", "Main Course", "Salads"];

function Logo() {
  return (
    <a className="logo" href="#home" aria-label="Bella Cucina home">
      <span className="logo-mark">â§</span>
      <span><strong>Bella Cucina</strong><small>ITALIAN RESTAURANT</small></span>
    </a>
  );
}

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [reservationMessage, setReservationMessage] = useState("");

  const visibleDishes = activeCategory === "All"
    ? dishes
    : dishes.filter((dish) => dish.category === activeCategory);

  function openReservation() {
    setMobileOpen(false);
    setReservationOpen(true);
    setReservationMessage("");
  }

  function handleReservation(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const date = formData.get("date");
    const time = formData.get("time");
    const guests = formData.get("guests");

    setReservationMessage(
      `Thank you, ${name}! Your request for ${guests} guest(s) on ${date} at ${time} has been received. Please call us to confirm your booking.`
    );
    event.currentTarget.reset();
  }

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="nav-wrap">
          <Logo />
          <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">
            {mobileOpen ? <X /> : <MenuIcon />}
          </button>
          <nav className={mobileOpen ? "main-nav open" : "main-nav"}>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#menu" onClick={closeMenu}>Menu</a>
            <a href="#story" onClick={closeMenu}>About</a>
            <a href="#gallery" onClick={closeMenu}>Gallery</a>
            <a href="#reviews" onClick={closeMenu}>Reviews</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <button className="nav-book mobile-book" onClick={openReservation}>Reserve a Table <ArrowRight size={16} /></button>
          </nav>
          <button className="nav-book desktop-book" onClick={openReservation}>Reserve a Table <ArrowRight size={16} /></button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="script-label">Welcome to</p>
            <h1>Bella Cucina</h1>
            <p className="hero-tagline">Good Food. Good Mood.</p>
            <p className="hero-copy">Experience the true taste of Italy with our<br className="desktop-break" /> fresh ingredients, authentic recipes and warm atmosphere.</p>
            <div className="hero-actions">
              <a className="button button-green" href="#menu">Explore Menu <ArrowRight size={17} /></a>
              <button className="button button-outline" onClick={openReservation}>Reserve a Table</button>
            </div>
          </div>
          <div className="hero-dots"><span /><i /><i /></div>
          <div className="hero-note"><span>01</span> / FRESHLY MADE, ALWAYS</div>
        </section>

        <section className="story section-light" id="story">
          <div className="story-photo">
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85" alt="Warm and inviting restaurant dining room" />
          </div>
          <div className="story-copy">
            <p className="eyebrow">OUR STORY</p>
            <h2>A Little Taste of Italy<br />in Your City</h2>
            <p>Bella Cucina was founded with a simple idea â€” to bring people together over delicious food. Our kitchen uses fresh ingredients to create authentic Italian dishes, served in a cozy and elegant setting.</p>
            <a className="text-link" href="#contact">Discover our story <ArrowRight size={16} /></a>
          </div>
          <div className="features">
            <div className="feature"><span><ChefHat /></span><div><h3>Authentic Recipes</h3><p>Traditional Italian taste</p></div></div>
            <div className="feature"><span><Leaf /></span><div><h3>Fresh Ingredients</h3><p>Always the best quality</p></div></div>
            <div className="feature"><span><Heart /></span><div><h3>Warm Atmosphere</h3><p>A place for everyone</p></div></div>
          </div>
        </section>

        <section className="menu-section section-dark" id="menu">
          <div className="section-heading">
            <p className="eyebrow eyebrow-gold">â€” &nbsp; OUR MENU &nbsp; â€”</p>
            <h2>Delicious Choices</h2>
            <p className="section-subtitle">Made with care. Served with love.</p>
          </div>
          <div className="filter-row" aria-label="Filter menu by category">
            {categories.map((category) => (
              <button
                key={category}
                className={activeCategory === category ? "filter active" : "filter"}
                onClick={() => setActiveCategory(category)}
              >{category}</button>
            ))}
          </div>
          <div className="dish-grid">
            {visibleDishes.map((dish) => (
              <article className="dish-card" key={dish.name}>
                <div className="dish-image"><img src={dish.image} alt={dish.name} loading="lazy" /></div>
                <div className="dish-info">
                  <div><h3>{dish.name}</h3><p>{dish.description}</p></div>
                  <strong>{dish.price}</strong>
                </div>
              </article>
            ))}
          </div>
          <p className="menu-disclaimer">Please let our team know about any allergies or dietary requirements.</p>
        </section>

        <section className="gallery-section section-light" id="gallery">
          <div className="gallery-heading">
            <div><p className="eyebrow">A LOOK INSIDE</p><h2>Moments at Bella Cucina</h2></div>
            <p>Good food tastes even better when shared.</p>
          </div>
          <div className="gallery-grid">
            {gallery.map((image, index) => <img key={image} src={image} alt={`Bella Cucina restaurant gallery ${index + 1}`} loading="lazy" />)}
          </div>
        </section>

        <section className="reviews section-light" id="reviews">
          <div className="reviews-title">
            <p className="eyebrow">TESTIMONIALS</p>
            <h2>What Our Guests Say</h2>
            <p>Real experiences. Real smiles.</p>
          </div>
          <article className="review">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=220&q=85" alt="Guest Sarah" />
            <div><div className="stars"><Star /><Star /><Star /><Star /><Star /></div><blockquote>â€œAn amazing dining experience! The food was outstanding and the ambience is perfect.â€</blockquote><strong>â€” Sarah K.</strong></div>
          </article>
          <article className="review">
            <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=220&q=85" alt="Guest Ali" />
            <div><div className="stars"><Star /><Star /><Star /><Star /><Star /></div><blockquote>â€œWonderful service, beautiful atmosphere and the pasta was absolutely delicious.â€</blockquote><strong>â€” Ali R.</strong></div>
          </article>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div className="footer-main">
          <Logo />
          <div className="footer-contact">
            <p><MapPin /> Your shop's location</p>
            <p><Phone /> Contact number</p>
            <p><Mail /> Your email</p>
          </div>
          <div className="footer-hours">
            <p><Clock3 /> <span><strong>Opening Hours</strong><br />Mon â€“ Sun: 12 PM â€“ 11 PM</span></p>
          </div>
          <button className="button button-gold" onClick={openReservation}>Reserve a Table <ArrowRight size={16} /></button>
        </div>
        <div className="footer-bottom">
          <span>Â© {new Date().getFullYear()} Bella Cucina. All rights reserved.</span>
          <div className="socials"><a href="https://instagram.com" aria-label="Instagram"><Instagram /></a><a href="https://facebook.com" aria-label="Facebook"><Facebook /></a><a href="https://youtube.com" aria-label="YouTube"><Youtube /></a></div>
        </div>
        <p className="demo-note">Portfolio concept website â€” restaurant details and reviews are sample content.</p>
      </footer>

      {reservationOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setReservationOpen(false);
        }}>
          <section className="reservation-modal" role="dialog" aria-modal="true" aria-labelledby="reservation-title">
            <button className="modal-close" onClick={() => setReservationOpen(false)} aria-label="Close reservation form"><X /></button>
            <p className="eyebrow">A TABLE IS WAITING</p>
            <h2 id="reservation-title">Make a Reservation</h2>
            <p className="modal-intro">Send us your preferred date and time. We'll be happy to welcome you.</p>
            {reservationMessage ? (
              <div className="success-message">
                <CalendarDays size={28} />
                <p>{reservationMessage}</p>
                <button className="button button-green" onClick={() => { setReservationMessage(""); setReservationOpen(false); }}>Done</button>
              </div>
            ) : (
              <form className="reservation-form" onSubmit={handleReservation}>
                <label>Your name<input name="name" type="text" placeholder="Full name" required minLength="2" /></label>
                <label>Email address<input name="email" type="email" placeholder="you@example.com" required /></label>
                <div className="form-row">
                  <label>Date<input name="date" type="date" required min={new Date().toISOString().split("T")[0]} /></label>
                  <label>Time<input name="time" type="time" required /></label>
                </div>
                <label>Number of guests
                  <select name="guests" defaultValue="2">
                    <option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="4">4 guests</option><option value="5">5 guests</option><option value="6">6 guests</option><option value="7">7 guests</option><option value="8">8 guests</option>
                  </select>
                </label>
                <button className="button button-green submit-booking" type="submit">Send Reservation Request <ArrowRight size={16} /></button>
                <small>This demo form does not send data to a restaurant booking system.</small>
              </form>
            )}
          </section>
        </div>
      )}
    </>
  );
}

export default App;

