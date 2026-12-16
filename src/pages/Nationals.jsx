
import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  CalendarDays,
  Trophy,
  Bot,
  Route,
  Sparkles,
  ArrowUpRight,
  IndianRupee,
  CheckCircle2,
  Navigation,
} from "lucide-react";

const competitions = [
  {
    number: "01",
    title: "Rescue Line",
    description:
      "Build and program an autonomous robot to navigate a line-based rescue course and overcome obstacles.",
    icon: Route,
    color: "#ff653d",
  },
  {
    number: "02",
    title: "Soccer",
    description:
      "Combine robotics, creativity, and technology to create an engaging robotic performance.",
    icon: Sparkles,
    color: "#ffc928",
  },
  {
    number: "03",
    title: "Rescue Maze",
    description:
      "Design an autonomous robot that navigates a maze and completes rescue challenges.",
    icon: Bot,
    color: "#63b3ff",
  },
];

const registrationUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLScfrmK7BrrgTHLaq0RfnNZRsi3Gc1w8jDwgskMzO2_TyT12-g/viewform?usp=sharing&ouid=112172292433476031909";

const venueAddress = "Knowledge Habitat School, Bengaluru, Karnataka, India";
const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(venueAddress);

export default function Nationals() {
  return (
    <main className="nat-page">
      <style>{`
        .nat-page {
          --nat-navy: #07101c;
          --nat-orange: #ff653d;
          --nat-yellow: #ffc928;
          background: #f5f6f8;
          color: #101b2a;
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont,
            "Segoe UI", sans-serif;
          overflow: hidden;
        }

        .nat-page * {
          box-sizing: border-box;
        }

        .nat-container {
          width: min(1160px, calc(100% - 40px));
          margin: 0 auto;
        }

        .nat-hero {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: 82px 0 76px;
          color: #f6f8fc;
          background:
            radial-gradient(ellipse at 82% 18%, rgba(255,101,61,.2), transparent 34%),
            radial-gradient(ellipse at 12% 100%, rgba(46,130,220,.2), transparent 36%),
            var(--nat-navy);
        }

        .nat-hero::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          opacity: .16;
          background-image:
            linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px);
          background-size: 42px 42px;
        }

        .nat-hero-grid {
          display: grid;
          grid-template-columns: 1.2fr .8fr;
          align-items: center;
          gap: 45px;
        }

        .nat-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 9px 14px;
          border: 1px solid rgba(255,255,255,.19);
          background: rgba(255,255,255,.06);
          border-radius: 999px;
          color: #e9eef6;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .nat-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--nat-yellow);
          box-shadow: 0 0 14px rgba(255,201,40,.8);
        }

        .nat-hero h1 {
          margin: 24px 0 18px;
          color: #fff;
          font-size: clamp(44px, 7vw, 80px);
          line-height: 1;
          letter-spacing: -3.5px;
          font-weight: 900;
        }

        .nat-hero h1 span {
          display: block;
          color: var(--nat-orange);
        }

        .nat-hero-copy {
          max-width: 600px;
          margin: 0;
          color: #bdc9d8;
          font-size: 17px;
          line-height: 1.8;
        }

        .nat-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 13px;
          margin-top: 30px;
        }

        .nat-btn {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          padding: 14px 19px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 800;
          text-decoration: none;
          transition: transform .2s ease;
        }

        .nat-btn:hover {
          transform: translateY(-2px);
        }

        .nat-btn-primary {
          color: #111827;
          background: var(--nat-yellow);
        }

        .nat-btn-secondary {
          color: #fff;
          border: 1px solid rgba(255,255,255,.24);
          background: rgba(255,255,255,.05);
        }

        .nat-art {
          position: relative;
          display: grid;
          place-items: center;
          min-height: 330px;
        }

        .nat-orbit {
          position: absolute;
          width: min(300px, 85%);
          aspect-ratio: 1;
          border: 1px solid rgba(255,255,255,.17);
          border-radius: 50%;
          transform: rotate(-25deg) scaleY(.76);
        }

        .nat-orbit::before {
          content: "";
          position: absolute;
          inset: 23px;
          border: 1px dashed rgba(255,201,40,.35);
          border-radius: 50%;
        }

        .nat-robot-card {
          position: relative;
          display: grid;
          place-items: center;
          width: 220px;
          height: 230px;
          border: 1px solid rgba(255,255,255,.17);
          border-radius: 28px;
          background: linear-gradient(145deg, rgba(255,255,255,.12), rgba(255,255,255,.025));
          box-shadow: 0 30px 80px rgba(0,0,0,.28);
        }

        .nat-robot-icon {
          color: var(--nat-yellow);
          filter: drop-shadow(0 0 22px rgba(255,201,40,.24));
        }

        .nat-art-label {
          position: absolute;
          bottom: 18px;
          color: #c9d5e3;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .nat-floating {
          position: absolute;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 11px 13px;
          color: #fff;
          background: #14263a;
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 12px;
          font-size: 12px;
          font-weight: 800;
        }

        .nat-floating-top {
          top: 28px;
          right: 0;
        }

        .nat-floating-bottom {
          bottom: 28px;
          left: 0;
        }

        .nat-info {
          background: #fff;
          border-bottom: 1px solid #e5e9ef;
        }

        .nat-info-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
        }

        .nat-info-item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 25px 20px;
          border-right: 1px solid #e8ebf0;
        }

        .nat-info-item:first-child {
          padding-left: 0;
        }

        .nat-info-item:last-child {
          border-right: 0;
        }

        .nat-info-icon {
          display: grid;
          flex: 0 0 46px;
          width: 46px;
          height: 46px;
          place-items: center;
          color: #f05a36;
          background: #fff0eb;
          border-radius: 13px;
        }

        .nat-info-label {
          margin: 0 0 5px;
          color: #758093;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .nat-info-value {
          margin: 0;
          color: #111c2b;
          font-size: 14px;
          font-weight: 800;
          line-height: 1.5;
        }

        .nat-section {
          padding: 80px 0;
        }

        .nat-heading {
          max-width: 680px;
          margin: 0 auto 42px;
          text-align: center;
        }

        .nat-kicker {
          color: #e65332;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .nat-heading h2 {
          margin: 13px 0 12px;
          color: #111c2b;
          font-size: clamp(30px, 4vw, 45px);
          line-height: 1.12;
          letter-spacing: -1.5px;
          font-weight: 900;
        }

        .nat-heading p {
          margin: 0;
          color: #657184;
          font-size: 15px;
          line-height: 1.8;
        }

        .nat-competition-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .nat-card {
          min-height: 270px;
          padding: 27px;
          background: #fff;
          border: 1px solid #e4e8ee;
          border-radius: 19px;
          transition: transform .2s ease, box-shadow .2s ease;
        }

        .nat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 45px rgba(16,28,45,.09);
        }

        .nat-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .nat-card-icon {
          display: grid;
          width: 54px;
          height: 54px;
          place-items: center;
          border-radius: 15px;
        }

        .nat-card-number {
          color: #a8b1bf;
          font-size: 12px;
          font-weight: 900;
        }

        .nat-card h3 {
          margin: 0 0 10px;
          color: #121d2d;
          font-size: 22px;
          font-weight: 900;
        }

        .nat-card p {
          margin: 0;
          color: #687587;
          font-size: 14px;
          line-height: 1.8;
        }

        .nat-details {
          color: #fff;
          background:
            radial-gradient(ellipse at 90% 0%, rgba(255,101,61,.15), transparent 35%),
            #091523;
        }

        .nat-details .nat-heading h2 {
          color: #fff;
        }

        .nat-details .nat-heading p {
          color: #aebacc;
        }

        .nat-details-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .nat-detail-card {
          padding: 30px;
          border: 1px solid rgba(255,255,255,.12);
          background: rgba(255,255,255,.045);
          border-radius: 20px;
        }

        .nat-detail-card h3 {
          margin: 0 0 24px;
          font-size: 21px;
          font-weight: 900;
        }

        .nat-fee-line {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          padding: 15px 0;
          color: #c1ccda;
          font-size: 14px;
          border-bottom: 1px solid rgba(255,255,255,.1);
        }

        .nat-fee-line strong {
          color: #fff;
          text-align: right;
        }

        .nat-fee-total {
          margin-top: 22px;
        }

        .nat-total-label {
          color: #d3dbe6;
          font-size: 13px;
          font-weight: 700;
        }

        .nat-total-amount {
          display: block;
          margin-top: 8px;
          color: var(--nat-yellow);
          font-size: clamp(28px, 4vw, 36px);
          font-weight: 900;
          letter-spacing: -1px;
        }

        .nat-total-note {
          margin-top: 9px;
          color: #9caabd;
          font-size: 11px;
        }

        .nat-note {
          display: flex;
          align-items: flex-start;
          gap: 11px;
          margin-top: 20px;
          color: #c4cfdd;
          font-size: 13px;
          line-height: 1.7;
        }

        .nat-note svg {
          flex: 0 0 auto;
          margin-top: 2px;
          color: var(--nat-yellow);
        }

        .nat-address {
          margin: -5px 0 22px;
          color: #c2ccda;
          font-size: 15px;
          line-height: 1.9;
        }

        .nat-cta {
          padding: 68px 0;
          background: #fff;
        }

        .nat-cta-box {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 28px;
          padding: 38px;
          border: 1px solid #e4e8ef;
          border-radius: 22px;
          background: #f0f3f7;
        }

        .nat-cta h2 {
          margin: 0 0 10px;
          color: #111c2b;
          font-size: clamp(25px, 4vw, 35px);
          letter-spacing: -1px;
          font-weight: 900;
        }

        .nat-cta p {
          max-width: 650px;
          margin: 0;
          color: #657184;
          font-size: 14px;
          line-height: 1.8;
        }

        .nat-cta .nat-btn {
          flex-shrink: 0;
          color: #fff;
          background: #111d2d;
        }

        .nat-footer-note {
          padding: 0 0 30px;
          color: #7b8696;
          background: #fff;
          font-size: 12px;
          text-align: center;
        }

        @media (max-width: 800px) {
          .nat-hero {
            padding: 60px 0 50px;
          }

          .nat-hero-grid {
            grid-template-columns: 1fr;
            gap: 25px;
          }

          .nat-hero h1 {
            letter-spacing: -2px;
          }

          .nat-art {
            min-height: 285px;
          }

          .nat-info-grid {
            grid-template-columns: 1fr;
            padding: 10px 0;
          }

          .nat-info-item,
          .nat-info-item:first-child {
            padding: 15px 0;
            border-right: 0;
            border-bottom: 1px solid #e8ebf0;
          }

          .nat-info-item:last-child {
            border-bottom: 0;
          }

          .nat-competition-grid,
          .nat-details-grid {
            grid-template-columns: 1fr;
          }

          .nat-card {
            min-height: auto;
          }

          .nat-cta-box {
            align-items: flex-start;
            flex-direction: column;
            padding: 27px;
          }
        }

        @media (max-width: 420px) {
          .nat-container {
            width: calc(100% - 28px);
          }

          .nat-hero-copy {
            font-size: 15px;
          }

          .nat-btn {
            width: 100%;
          }

          .nat-detail-card {
            padding: 22px;
          }

          .nat-fee-line {
            font-size: 13px;
          }
        }
      `}</style>

      {/* Hero */}
      <section className="nat-hero">
        <div className="nat-container nat-hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="nat-eyebrow">
              <span className="nat-dot" />
              RoboCup Junior India
            </div>

            <h1>
              Nationals
              <span>2027.</span>
            </h1>

            <p className="nat-hero-copy">
              The national stage for young robotics innovators. Bring your
              ideas, engineering skills, and robot designs to RoboCup Junior
              Nationals in Bengaluru.
            </p>

            <div className="nat-actions">
              <a
                className="nat-btn nat-btn-primary"
                href={registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Register Now <ArrowUpRight size={18} />
              </a>

              <a className="nat-btn nat-btn-primary" href="#nat-competitions">
                Explore Competitions <ArrowUpRight size={18} />
              </a>

              <a className="nat-btn nat-btn-secondary" href="#nat-venue">
                View Venue <MapPin size={17} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="nat-art"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="nat-orbit" />

            <div className="nat-robot-card">
              <Bot
                className="nat-robot-icon"
                size={112}
                strokeWidth={1.25}
              />
              <div className="nat-art-label">India's National Stage</div>
            </div>

            <div className="nat-floating nat-floating-top">
              <Trophy size={16} color="#ffc928" />
              National Competition
            </div>

            <div className="nat-floating nat-floating-bottom">
              <Sparkles size={16} color="#ff653d" />
              Imagine · Build · Compete
            </div>
          </motion.div>
        </div>
      </section>

      {/* Event information */}
      <section className="nat-info" aria-label="Nationals event information">
        <div className="nat-container nat-info-grid">
          <div className="nat-info-item">
            <div className="nat-info-icon">
              <CalendarDays size={22} />
            </div>
            <div>
              <p className="nat-info-label">Competition Dates</p>
              <p className="nat-info-value">9–10 January 2027</p>
            </div>
          </div>

          <div className="nat-info-item">
            <div className="nat-info-icon">
              <MapPin size={22} />
            </div>
            <div>
              <p className="nat-info-label">Venue</p>
              <p className="nat-info-value">Knowledge Habitat School</p>
            </div>
          </div>

          <div className="nat-info-item">
            <div className="nat-info-icon">
              <IndianRupee size={22} />
            </div>
            <div>
              <p className="nat-info-label">Total Fee Including GST</p>
              <p className="nat-info-value">₹6,000.00 +tax</p>
            </div>
          </div>
        </div>
      </section>

      {/* Competition categories */}
      <section className="nat-section" id="nat-competitions">
        <div className="nat-container">
          <div className="nat-heading">
            <span className="nat-kicker">The Challenges</span>
            <h2>Three competitions. One national stage.</h2>
            <p>
              Explore the robotics challenges that bring together
              programming, engineering, creativity, and teamwork.
            </p>
          </div>

          <div className="nat-competition-grid">
            {competitions.map((competition, index) => {
              const Icon = competition.icon;

              return (
                <motion.article
                  className="nat-card"
                  key={competition.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="nat-card-top">
                    <div
                      className="nat-card-icon"
                      style={{
                        color: competition.color,
                        background: `${competition.color}18`,
                      }}
                    >
                      <Icon size={27} />
                    </div>

                    <span className="nat-card-number">
                      {competition.number}
                    </span>
                  </div>

                  <h3>{competition.title}</h3>
                  <p>{competition.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Fee and venue */}
      <section className="nat-section nat-details" id="nat-fees">
        <div className="nat-container">
          <div className="nat-heading">
            <span className="nat-kicker">Event Essentials</span>
            <h2>Everything you need to plan.</h2>
            <p>
              Check the fee calculation and venue details for RoboCup Junior
              Nationals.
            </p>
          </div>

          <div className="nat-details-grid">
            <article className="nat-detail-card">
              <h3>Registration Fee</h3>

              <div className="nat-fee-line">
                <span>Base fee</span>
                <strong>₹6,000.00</strong>
              </div>

              <div className="nat-fee-line">
                <span>GST (18%)</span>
                <strong>₹tax</strong>
              </div>

              <div className="nat-fee-total">
                <span className="nat-total-label">Total payable</span>
                <span className="nat-total-amount">₹6,000.00 +tax</span>
                <div className="nat-total-note">
                  *Same fee structure as the Hyderabad page; confirmation
                  for Nationals is required.
                </div>
              </div>

              <div className="nat-note">
                <CheckCircle2 size={18} />
                <span>
                  Confirm the final fee, eligibility, and what the
                  registration includes with the event organisers.
                </span>
              </div>
            </article>

            <article className="nat-detail-card" id="nat-venue">
              <h3>Nationals Venue</h3>

              <p className="nat-address">
                <strong>Knowledge Habitat School</strong>
                <br />
                Bengaluru, Karnataka, India
              </p>

              <div className="nat-note">
                <CalendarDays size={18} />
                <span>
                  <strong>9–10 January 2027</strong>
                  <br />
                  Reporting time and the detailed event schedule are to be
                  confirmed by the organisers.
                </span>
              </div>

              <a
                className="nat-btn nat-btn-primary"
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Find Venue <Navigation size={17} />
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* Closing section */}
      <section className="nat-cta">
        <div className="nat-container">
          <div className="nat-cta-box">
            <div>
              <h2>Get ready for Nationals.</h2>
              <p>
                Prepare your robot, bring your team's ideas to life, and
                get ready for the national robotics competition in Bengaluru.
                Follow official announcements for registration and event
                updates.
              </p>
            </div>

            <a
              className="nat-btn"
              href={registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Register Now <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <div className="nat-footer-note">
          RoboCup Junior India · Nationals 2027
        </div>
      </section>
    </main>
  );
}
