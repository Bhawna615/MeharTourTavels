import React, { useState, useEffect } from "react";
import "./home.css";
import PangiImg from "../assets/pangi-7.png";
// Import images
import manaliImg from "../assets/manali.png";
import shimlaImg from "../assets/shimla.png";
// import kashmirImg from "../assets/kashmir.png";
import dharamshalaImg from "../assets/dharamshala.png";
import spitiImg from "../assets/spiti.png";
import dalhousieImg from "../assets/dalhousie.png";
import { useNavigate } from "react-router-dom";
import TestimonialsSection from "./TestimonialsSection";
import ImageSlider from "./ImageSlider";
import AnimatedImageViewer from "./AnimatedImageViewer";
// Sample drivers (you can change anytime)
import 'bootstrap-icons/font/bootstrap-icons.css';
import HomeHero from "./HomeHero";
const sampleDrivers = [
  {
    name: "Mehar Chand",
    experience: 12,
    img: "https://i.ibb.co/VLTw1g2/driver1.jpg",
  },
  {
    name: "Tara Chand",
    experience: 9,
    img: "https://i.ibb.co/LS4wSWN/driver2.jpg",
  },
  {
    name: "Karam Chand",
    experience: 15,
    img: "https://i.ibb.co/5GvmWnr/driver3.jpg",
  },
];

// Slider images and content
const slides = [
  { img: manaliImg, title: "Manali", desc: "A stunning hill station surrounded by snow-capped peaks — perfect for adventure and honeymoon trips." },
  { img: shimlaImg, title: "Shimla", desc: "The Queen of Hills, known for colonial charm, serene beauty, and calm surroundings." },
  // { img: kashmirImg, title: "Kashmir", desc: "Known as Heaven on Earth, Kashmir offers breathtaking lakes, snowy meadows & peaceful valleys." },
  { img: dharamshalaImg, title: "Dharamshala", desc: "A peaceful blend of nature, spirituality, monasteries & Tibetan culture." },
  { img: dalhousieImg, title: "Dalhousie", desc: "A peaceful hill station with scenic views and colonial architecture." },
  { img: spitiImg, title: "Spiti Valley", desc: "Known for its high-altitude desert landscapes and ancient monasteries." },
  { img: PangiImg, title: "Pangi Valley", desc: "A hidden gem with rugged terrain, deep gorges, and vibrant culture." },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home">

      {/* Hero Section */}
      {/* Hero Section */}
<section className="hero">
  {/* Background Slider */}
  <div className="hero-slider">
    <img
      src={slides[currentSlide].img}
      alt={slides[currentSlide].title}
      className="hero-bg-image"
    />
  </div>

  {/* Overlay */}
  <div className="hero-overlay"></div>

  {/* Content */}
  <div className="hero-content">
    <h1>Mehar Tour & Travels</h1>
    <h2 className="hero-quote">
      "Where every mountain peak has a story waiting to be discovered."
    </h2>
    <p>
      From snowy valleys to peaceful lakes — discover handpicked destinations
      with unforgettable experiences.
    </p>
    <a href="/tours-packages" className="hero-btn">
      Explore Packages
    </a>
  </div>
</section>


      {/* Featured Places Section */}
      <section className="featured-places">
        <p className="title">Top Tourist Places</p>
        <p className="section-intro">
          Handpicked destinations curated specially for family trips, honeymoons, adventure tours, and pilgrimages.
        </p>

        <div className="place-grid">
          <div className="place-card">
            <img src={manaliImg} alt="Manali" />
            <div className="place-info">
              <h3>Manali</h3>
              <p className="desc">A stunning hill station surrounded by snow-capped peaks and lush forests.</p>
              <ul>
                <li>• Solang Valley</li>
                <li>• Rohtang Pass</li>
                <li>• Atal Tunnel</li>
                <li>• Hadimba Temple</li>
              </ul>
            </div>
          </div>

          <div className="place-card">
            <img src={shimlaImg} alt="Shimla" />
            <div className="place-info">
              <h3>Shimla</h3>
              <p className="desc">The Queen of Hills, known for colonial charm & serene beauty.</p>
              <ul>
                <li>• Mall Road</li>
                <li>• Kufri Snow Point</li>
                <li>• Jakhoo Temple</li>
                <li>• Ridge Ground</li>
              </ul>
            </div>
          </div>

         <div className="place-card">
  <img 
    src={manaliImg}
    alt="Manali" 
  />
  <div className="place-info">
    <h3>Manali</h3>
    <p className="desc">
      A beautiful hill station known for snow-capped mountains, adventure sports, ancient temples, and scenic valleys.
    </p>
    <ul>
      <li>• Solang Valley</li>
      <li>• Rohtang Pass</li>
      <li>• Hadimba Temple</li>
      <li>• Mall Road</li>
    </ul>
  </div>
</div>


          <div className="place-card">
            <img src={dharamshalaImg} alt="Dharamshala" />
            <div className="place-info">
              <h3>Dharamshala</h3>
              <p className="desc">A peaceful blend of nature, spirituality & Tibetan culture.</p>
              <ul>
                <li>• McLeodganj</li>
                <li>• Tea Gardens</li>
                <li>• Triund Trek</li>
                <li>• Dalai Lama Temple</li>
              </ul>
            </div>
          </div>

          <div className="place-card">
            <img src={spitiImg} alt="Spiti Valley" />
            <div className="place-info">
              <h3>Spiti Valley</h3>
              <p className="desc">The cold desert mountain valley known for monasteries & surreal landscapes.</p>
              <ul>
                <li>• Key Monastery</li>
                <li>• Chandratal Lake</li>
                <li>• Kaza</li>
                <li>• Pin Valley</li>
              </ul>
            </div>
          </div>

          <div className="place-card">
            <img src={dalhousieImg} alt="Dalhousie" />
            <div className="place-info">
              <h3>Dalhousie</h3>
              <p className="desc">A British-era hill town with pine valleys, colonial charm & mountain views.</p>
              <ul>
                <li>• Khajjiar</li>
                <li>• Dainkund Peak</li>
                <li>• Panchpula</li>
                <li>• Satdhara Falls</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
<ImageSlider/>

      {/* WHY CHOOSE US */}
    <section className="why-choose">
  <h1>Why Choose Us?</h1>

  <div className="why-grid">

    <div className="why-card">
      <div className="card-inner">
        <div className="card-front">✔ Experienced Drivers</div>
        <div className="card-back">Our drivers have 10+ years of experience ensuring safe & smooth journeys.</div>
      </div>
    </div>

    <div className="why-card">
      <div className="card-inner">
        <div className="card-front">✔ Affordable Tours</div>
        <div className="card-back">Best budget-friendly tour packages tailored to your needs.</div>
      </div>
    </div><div className="why-card">
      <div className="card-inner">
        <div className="card-front">✔ Customizable Trips</div>
        <div className="card-back">Modify routes, hotels, and schedules based on your preference.</div>
      </div>
    </div>
    
    <div className="why-card">
      <div className="card-inner">
        <div className="card-front">✔ Verified Hotels</div>
        <div className="card-back">Stay in safe, hygienic, and verified hotels only.</div>
      </div>
    </div>

    {/* <div className="why-card">
      <div className="card-inner">
        <div className="card-front">✔ 24×7 Support</div>
        <div className="card-back">We are always available to help you during your trip.</div>
      </div>
    </div>

    <div className="why-card">
      <div className="card-inner">
        <div className="card-front">✔ Customizable Trips</div>
        <div className="card-back">Modify routes, hotels, and schedules based on your preference.</div>
      </div>
    </div> */}

  </div>
  <HomeHero />
</section>

      {/* TESTIMONIALS */}
      {/* <section className="testimonials">
        <h2>What Our Customers Say</h2>
        <div className="testi-grid">
          <div className="testi-card">
            ⭐⭐⭐⭐⭐
            <p>“Best trip experience! Everything was perfectly managed.”</p>
            <h4>- Anjali Sharma</h4>
          </div>
          <div className="testi-card">
            ⭐⭐⭐⭐⭐
            <p>“Clean car, polite driver, and great service.”</p>
            <h4>- Rohit Verma</h4>
          </div>
          <div className="testi-card">
            ⭐⭐⭐⭐⭐
            <p>“Affordable packages and smooth trip planning.”</p>
            <h4>- Priya Mehta</h4>
          </div>
        </div>
      </section> */}
      <TestimonialsSection />
      <AnimatedImageViewer/>

      {/* OUR DRIVERS */}
      <section className="drivers-section">
        <h2>Meet Our Experienced Drivers</h2>
        <div className="drivers-grid"style={{display:"flex",justifyContent:"center",alignContent:"center",gap:"30px",flexWrap:"wrap"}}>
          {sampleDrivers.map((d, index) => (
            <div className="driver-card" key={index}>
              <img src={d.img} alt={d.name} className="driver-img" />
              <h3>{d.name}</h3>
              <p>{d.experience} Years Experience</p>
            </div>
          ))}
        </div>
      </section>

      {/* TOP PACKAGES */}
      {/* TOP PACKAGES */}
<section className="packages">
  <h2>Top Selling Packages</h2>

  <div className="package-grid">

    {/* Shimla – Chandigarh */}
<div className="package-card">
  <div className="package-img">
    <img src={manaliImg} alt="Shimla Chandigarh" />
  </div>

  <div className="package-info">
    <div className="meta">
      <span>
        <i className="fa-solid fa-location-dot"></i> Shimla – Chandigarh
      </span>
      <span>
        <i className="fa-solid fa-calendar-days"></i> 06 Nights / 07 Days
      </span>
    </div>

    <h3>Shimla Chandigarh Tour</h3>

    <button className="view-btn" onClick={() => navigate("/shimla-chandigarh-tour")}>
      View Details
    </button>
  </div>
</div>

    {/* Spiti */}
    <div className="package-card">
      <div className="package-img">
        <img src={spitiImg} alt="Spiti" />
      </div>

      <div className="package-info">
        <div className="meta">
          <span><i className="fa-solid fa-location-dot"></i> Himachal Pradesh</span>
          <span><i className="fa-solid fa-calendar-days"></i> 09 Nights / 10 Days</span>
        </div>

        <h3>Spiti Tour</h3>
         <button className="view-btn" onClick={() => navigate("/spiti-tour")}>
  View Details
</button>
      </div>
    </div>

    {/* Shimla Manali */}
    <div className="package-card">
      <div className="package-img">
        <img src={manaliImg} alt="Manali" />
      </div>

      <div className="package-info">
        <div className="meta">
          <span><i className="fa-solid fa-location-dot"></i> Himachal Pradesh</span>
          <span><i className="fa-solid fa-calendar-days"></i> 06 Nights / 07 Days</span>
        </div>

        <h3>Shimla Manali Tour</h3>
         <button className="view-btn" onClick={() => navigate("/manali-tour")}>
          View Details</button>
      </div>
    </div>

  </div>
</section>


      {/* CONTACT FORM */}
      <section className="contact-form">
        <h2>Get Free Tour Quote</h2>
        <form>
          <input type="text" placeholder="Your Name" required />
          <input type="number" placeholder="Phone Number" required />
          <input type="text" placeholder="Destination" required />
          <input type="number" placeholder="No. of People" required />
          <textarea placeholder="Message"></textarea>
          <button type="submit">Submit</button>
        </form>
      </section>

      {/* WHATSAPP FLOATING BUTTON */}
      <a
        href="https://wa.me/919418094125 "
        target="_blank"
        className="whatsapp-float"
      >
        <i class="bi bi-whatsapp"></i>
      </a>
    </div>
  );
}
