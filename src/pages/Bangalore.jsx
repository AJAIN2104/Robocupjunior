import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, CalendarDays, MapPin, Navigation, Trophy, CheckCircle2 } from "lucide-react";
import "./Bangalore.css";

const registrationUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLScfrmK7BrrgTHLaq0RfnNZRsi3Gc1w8jDwgskMzO2_TyT12-g/viewform?usp=sharing&ouid=112172292433476031909";
const venueAddress =
  "The Knowledge Habitat School, Survey No. 13, Nehru Nagar, Shivanahalli Road, Off Jakkur – Yelahanka Road, Bengaluru, Karnataka 560064";
const mapsUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(venueAddress);
const mapEmbedUrl = "https://maps.google.com/maps?q=" + encodeURIComponent(venueAddress) + "&z=15&output=embed";

function RegisterButton() {
  return (
    <a className="blr-button blr-button-primary" href={registrationUrl} target="_blank" rel="noopener noreferrer">
      Register Your Team <ArrowUpRight size={18} />
    </a>
  );
}

export default function Bangalore() {
  return (
    <main className="blr-page">
      <section className="blr-hero">
        <div className="blr-container blr-hero-grid">
          <div>
            <span className="blr-badge"><span /> Registration is open</span>
            <p className="blr-eyebrow">ROBOCUP JUNIOR INDIA / KARNATAKA REGIONAL</p>
            <h1>Bengaluru.<br /><em>Build. Code.<br />Compete.</em></h1>
            <p className="blr-hero-copy">
              Your next robotics challenge starts here. Bring your team, your ideas,
              and your robot to the Bengaluru regional event.
            </p>
            <div className="blr-actions">
              <RegisterButton />
              <a className="blr-button blr-button-outline" href="#blr-venue">
                Explore the Venue <MapPin size={18} />
              </a>
            </div>
          </div>
          <div className="blr-date-card">
            <div className="blr-date-card-top"><Trophy size={26} /><span>THE REGIONAL STAGE</span></div>
            <p className="blr-date-month">JANUARY 2027</p>
            <div className="blr-date-number">09<span>SATURDAY</span></div>
            <div className="blr-date-location"><MapPin size={20} /><div><strong>Knowledge Habitat School</strong><span>Bengaluru, Karnataka</span></div></div>
            <p className="blr-date-footer">One team. Endless possibilities.</p>
          </div>
        </div>
      </section>

      <section className="blr-facts" aria-label="Event at a glance">
        <div className="blr-container blr-facts-grid">
          <div><CalendarDays /><span>EVENT DATE<strong><time dateTime="2027-01-09">9 January 2027</time></strong></span></div>
          <div><MapPin /><span>THE VENUE<strong>Knowledge Habitat School</strong></span></div>
          <div><Trophy /><span>THE EVENT<strong>Bengaluru Regional</strong></span></div>
        </div>
      </section>

      <section className="blr-section">
        <div className="blr-container blr-overview">
          <div>
            <p className="blr-eyebrow">YOUR NEXT CHALLENGE</p>
            <h2>Big ideas.<br />Real robots.<br /><em>Your team.</em></h2>
            <p className="blr-copy">Put your creativity, programming, and engineering skills into action.
              Join fellow young robotics enthusiasts in Bengaluru for a day built around learning and competition.</p>
          </div>
          <div className="blr-plan-card">
            <h3>Get ready for event day</h3>
            <p>A little preparation goes a long way.</p>
            <ul>
              <li><CheckCircle2 size={20} /><div><strong>Register your team</strong><span>Complete the registration form with your team details.</span></div></li>
              <li><CheckCircle2 size={20} /><div><strong>Prepare your robot</strong><span>Review the applicable competition rules and plan your equipment.</span></div></li>
              <li><CheckCircle2 size={20} /><div><strong>Plan your visit</strong><span>Find the venue below and check with the organisers for reporting time and the event schedule.</span></div></li>
            </ul>
            <Link className="blr-text-link" to="/contact">Questions? Contact the team <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>

      <section className="blr-section blr-venue-section" id="blr-venue" aria-labelledby="blr-venue-title">
        <div className="blr-container">
          <p className="blr-eyebrow">MEET US HERE</p>
          <h2 id="blr-venue-title">Find your way to <em>the action.</em></h2>
          <div className="blr-venue-grid">
            <div className="blr-venue-info">
              <span className="blr-venue-icon"><MapPin size={28} /></span>
              <h3>Knowledge Habitat School</h3>
              <address>Survey No. 13, Nehru Nagar,<br />Shivanahalli Road, Off Jakkur – Yelahanka Road,<br />Bengaluru, Karnataka 560064</address>
              <p className="blr-venue-date"><CalendarDays size={18} /> 9 January 2027</p>
              <a className="blr-button blr-button-dark" href={mapsUrl} target="_blank" rel="noopener noreferrer">
                Get Directions <Navigation size={17} />
              </a>
              <a className="blr-text-link blr-map-link" href={mapsUrl} target="_blank" rel="noopener noreferrer">
                Open in Google Maps <ArrowUpRight size={16} />
              </a>
            </div>
            <iframe
              className="blr-map"
              title="Map showing Knowledge Habitat School in Bengaluru"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="blr-section">
        <div className="blr-container blr-closing">
          <div><p className="blr-eyebrow">READY TO TAKE THE STAGE?</p><h2>See you in <em>Bengaluru.</em></h2><p>9 January 2027. Bring your ideas to life.</p></div>
          <RegisterButton />
        </div>
      </section>
    </main>
  );
}