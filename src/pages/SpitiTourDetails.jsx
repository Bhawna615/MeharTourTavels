import React, { useEffect } from "react";
import "./TourDetails.css";

// Hero / gallery images
import spitiHero from "../assets/spiti.png";
import g1 from "../assets/Narkanda/Narkanda.png";
import g2 from "../assets/Narkanda/Sangla.png";
import g3 from "../assets/Narkanda/Chitkul.png";
import g4 from "../assets/Narkanda/Kalpa.png";
import g5 from "../assets/Narkanda/Tabo.png";
import g6 from "../assets/Narkanda/Kaza.png";
import g7 from "../assets/Narkanda/Chandratal.png";
import g8 from "../assets/Narkanda/Manali.png";

export default function SpitiTourDetails() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const tourDays = [
    {
      title: "Day 01: Chandigarh → Narkanda (180 km)",
      points: [
        "Pickup from Chandigarh Airport / Railway Station",
        "Drive to Narkanda",
        "Visit Fagu, Hatu Peak & Tanni Jubbar Lake",
        "Check-in to hotel",
        "Dinner & Overnight stay",
      ],
      image: g1,
    },
    {
      title: "Day 02: Narkanda → Sangla (160 km / 6 hrs)",
      points: [
        "Breakfast at hotel",
        "Drive to Sangla – beautiful Baspa valley",
        "Explore forest slopes & Himalayan views",
        "Check-in at hotel",
        "Dinner & Overnight stay",
      ],
      image: g2,
    },
    {
      title: "Day 03: Sangla → Chitkul (25 km / 1.5 hrs)",
      points: [
        "Drive to Chitkul – last Indian village",
        "Enjoy Baspa river views",
        "Walk through the village",
        "Return to Sangla",
        "Overnight stay at hotel",
      ],
      image: g3,
    },
    {
      title: "Day 04: Sangla → Kalpa (31 km / 6 hrs)",
      points: [
        "Drive to Kalpa",
        "Explore Reckong Peo, Kothi, Jangi, Roghi Village",
        "View Kinner Kailash peaks",
        "Check-in at hotel",
        "Dinner & Overnight",
      ],
      image: g4,
    },
    {
      title: "Day 05: Kalpa → Tabo (50 km / 1.5 hrs)",
      points: [
        "Breakfast and drive to Tabo",
        "Visit Dhankar Gompa",
        "Explore Tabo village",
        "Check-in at hotel",
        "Overnight stay",
      ],
      image: g5,
    },
    {
      title: "Day 06: Tabo → Kaza",
      points: [
        "Drive to Kaza",
        "Visit Key Monastery",
        "Visit Hikkim, Komic & Langza (highest motorable villages)",
        "Explore Fossil Park",
        "Overnight stay in Kaza",
      ],
      image: g6,
    },
    {
      title: "Day 07: Kaza Sightseeing",
      points: [
        "Key Monastery visit",
        "Komic (world’s highest motorable village)",
        "Lunch at Langza",
        "Visit Fossil Park",
        "Return to Kaza for night stay",
      ],
      image: g6,
    },
    {
      title: "Day 08: Kaza → Chandratal",
      points: [
        "Drive towards Kunzum Pass",
        "Cross into Lahaul Valley",
        "Reach Chandratal campsite",
        "Evening walk around the turquoise lake",
        "Night stay at camps",
      ],
      image: g7,
    },
    {
      title: "Day 09: Chandratal → Manali",
      points: [
        "Start early morning",
        "Drive towards Gramphoo & Batal",
        "Cross Rohtang Pass",
        "Arrive in Manali",
        "Check-in & rest",
        "Overnight stay",
      ],
      image: g8,
    },
    {
      title: "Day 10: Manali → Chandigarh (Departure)",
      points: [
        "Checkout from hotel",
        "Drive back to Chandigarh",
        "Drop at Airport / Railway Station",
        "Tour Ends with Beautiful Memories",
      ],
      image: g8,
    },
  ];

  return (
    <div className="col-xxl-8 col-xl-8 col-lg-7">
      <div className="tour-details-wrapper">
        <div className="tour-details mb-25">

          {/* Duration + Locations */}
      <div className="tour-details-destination-info">
  <div className="search-icon-bg is-big">
    <span className="bi-wrapper">
      <i className="bi bi-alarm"></i>
    </span>
  </div>
  <div className="tour-details-destination-info-title">
    <p className="tour-details-destination-info-top mb-0">Duration</p>
    <span className="tour-details-destination-info-bottom small">
      09 Nights / 10 Days
    </span>
  </div>
</div>

<div className="tour-details-destination-info">
  <div className="search-icon-bg is-big">
    <span className="bi-wrapper">
      <i className="bi bi-geo-alt"></i>
    </span>
  </div>
  <div className="tour-details-destination-info-title">
    <p className="tour-details-destination-info-top mb-0">Locations</p>
    <span className="tour-details-destination-info-bottom">
      Narkanda, Sangla, Chitkul, Kalpa, Tabo, Kaza, Chandratal, Manali
    </span>
  </div>
</div>

          {/* Hero Image */}
          <div className="tour-details-thumb details-slide-full mb-30">
            <img src={spitiHero} alt="Spiti Tour" />
          </div>

          {/* Tabs */}
          <div className="tour-details-content">
            <div className="tour-details-nav-tabs mb-35">
              <nav>
                <div className="nav nav-tabs" id="nav-tab" role="tablist">
                  <button className="nav-link active" id="nav-overview-tab" data-bs-toggle="tab" data-bs-target="#nav-overview" type="button" role="tab">Overview</button>
                  <button className="nav-link" id="nav-gallery-tab" data-bs-toggle="tab" data-bs-target="#nav-gallery" type="button" role="tab">Gallery</button>
                </div>
              </nav>

              <div className="tab-content" id="nav-tabContent">

                {/* Overview Tab */}
                <div className="tab-pane fade show active" id="nav-overview" role="tabpanel">

                  {/* Tour Plan Accordion */}
                  <div className="tour-details-faq mb-35">
                    <h4 className="tour-details-title mb-20">Tour Plan</h4>
                    <div className="accordion-wrapper faq-style-3">
                      <div className="accordion" id="accordionExampleThree">
                        {tourDays.map((day, index) => (
                          <div className="accordion-item" key={index}>
                            <h6 className="accordion-header" id={`heading${index}`}>
                              <button className={`accordion-button ${index !== 0 ? "collapsed" : ""}`} data-bs-toggle="collapse" data-bs-target={`#collapse${index}`} aria-expanded={index === 0 ? "true" : "false"}>
                                {day.title}
                              </button>
                            </h6>
                            <div id={`collapse${index}`} className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}>
                              <div className="accordion-body itinerary-card">
                                <img src={day.image} alt={day.title} className="itinerary-image" />
                                <ul className="itinerary-points">
                                  {day.points.map((point, i) => <li key={i}>{point}</li>)}
                                </ul>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>

                {/* Gallery Tab */}
                <div className="tab-pane fade" id="nav-gallery">
                  <div className="tour-details-gallery mb-35">
                    <div className="row gy-24">
                      {[g1,g2,g3,g4,g5,g6,g7,g8].map((img,i)=>(
                        <div className="col-lg-4 col-md-6" key={i}>
                          <div className="tour-details-gallery-thumb image-hover-effect-two position-relative">
                            <img src={img} alt={`Gallery ${i+1}`} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}