import React from "react";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export default function Bangalore() {
  return (
    <main className="inner-page">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">REGIONAL / KARNATAKA</span>
          <h1>Bengaluru.<br /><em>Build your next challenge.</em></h1>
          <p>
            Welcome to the Bengaluru (Bangalore) regional page for RoboCup Junior India.
            Find updates on local robotics events and opportunities for teams in Karnataka.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="bangalore-event-heading">
        <div className="container narrow">
          <span className="eyebrow">EVENT UPDATES</span>
          <h2 id="bangalore-event-heading">Bengaluru regional event</h2>
          <p className="lead">
            Join us at Knowledge Habitat School, Bengaluru, on 9 January 2027. Competition categories and registration details will be announced here.
          </p>
          <div className="event-meta">
            <span><CalendarDays size={18} /> Date: 9 January 2027</span>
            <span><MapPin size={18} /> Venue: Knowledge Habitat School, Bengaluru</span>
          </div>
        </div>
      </section>

      <section className="section dark-section">
        <div className="container narrow">
          <span className="eyebrow">GET INVOLVED</span>
          <h2>Start your robotics journey in Bengaluru.</h2>
          <p className="lead">
            Have a question about participating, mentoring, or supporting a regional event?
            Get in touch with RoboCup India.
          </p>
          <Link className="btn primary" to="/contact">
            Contact the Team <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}