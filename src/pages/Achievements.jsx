import React from "react";
import { ArrowUpRight, CalendarDays, MapPin, Trophy } from "lucide-react";
import "./Achievements.css";

export default function Achievements() {
  return (
    <main className="achievements-page">
      <section className="achievement-hero">
        <div className="container">
          <span className="achievement-eyebrow">OUR ACHIEVEMENTS</span>
          <h1>Young innovators.<br /><em>International success.</em></h1>
          <p>Celebrating the students and mentors taking Indian robotics to the international stage.</p>
          <a className="achievement-jump" href="#macao-2026">Discover the achievement <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </section>

      <article id="macao-2026" className="container achievement-story" aria-labelledby="achievement-title">
        <div className="achievement-intro">
          <span className="achievement-eyebrow">MACAO 2026 / ROBOCUPJUNIOR</span>
          <span className="achievement-award"><Trophy size={18} aria-hidden="true" /> Joint first prize · Super Team Challenge</span>
          <h2 id="achievement-title">Bishop Cotton Boys’ School shines on the international stage.</h2>
          <p className="achievement-lead">Parinay A and Manit Gupta of Class 8F earned joint first prize in the Super Team Challenge under the RoboCupJunior Rescue Maze category.</p>
          <div className="achievement-meta">
            <span><CalendarDays size={17} aria-hidden="true" /> 27–29 November 2026</span>
            <span><MapPin size={17} aria-hidden="true" /> Pui Ching Middle School, Macao, China</span>
          </div>
        </div>

        <figure className="achievement-photo">
          <img src="/images/achievements/macao-2026-award.jpeg" alt="Students with trophies at the RoboCupJunior Rescue Maze first-place Super Team award ceremony in Macao, 2026" width="1600" height="900" fetchPriority="high" />
          <figcaption>Celebrating first place in the RoboCupJunior Rescue Maze Super Team Challenge at the Macao Invitational Tournament 2026.</figcaption>
        </figure>

        <div className="achievement-details">
          <div className="achievement-copy">
            <span className="achievement-eyebrow">THE ACHIEVEMENT</span>
            <h3>A shared victory in robotics.</h3>
            <p>Representing Bishop Cotton Boys’ School, Bengaluru, Parinay A and Manit Gupta competed at the RoboCup Asia-Pacific Macao Invitational Tournament 2026, hosted by Pui Ching Middle School.</p>
            <p>According to the NewsTrail report, the students were declared joint winners with the team from Macau, China, following a tie in the Super Team Challenge. Their performance brought international recognition to the school in robotics and technological innovation.</p>
            <h3>The mentors behind the milestone.</h3>
            <p>The students were trained, guided and accompanied by Mrs Sheba Rajasigamani of Bishop Cotton Boys’ School and Mrs Selin Sebastin of LSCL. The report credits their dedicated mentorship and guidance with helping prepare the students for the competition.</p>
            <p className="achievement-source">Source: NewsTrail, Campus Buzz — “Bishop Cotton Boys’ School achieves international success”.</p>
          </div>
          <aside className="achievement-facts" aria-labelledby="achievement-facts-title">
            <Trophy size={32} aria-hidden="true" />
            <h3 id="achievement-facts-title">Achievement at a glance</h3>
            <dl>
              <div><dt>Award</dt><dd>Joint first prize</dd></div>
              <div><dt>Challenge</dt><dd>Super Team Challenge</dd></div>
              <div><dt>Category</dt><dd>RoboCupJunior Rescue Maze</dd></div>
              <div><dt>Students</dt><dd>Parinay A &amp; Manit Gupta</dd></div>
              <div><dt>School</dt><dd>Bishop Cotton Boys’ School, Bengaluru</dd></div>
              <div><dt>Class</dt><dd>8F</dd></div>
            </dl>
          </aside>
        </div>

        <section className="achievement-press" aria-labelledby="achievement-press-title">
          <div>
            <span className="achievement-eyebrow">IN THE PRESS</span>
            <h2 id="achievement-press-title">A moment of pride.<br />A story worth sharing.</h2>
            <p>NewsTrail’s Campus Buzz featured the students’ international success and the mentors who supported their journey.</p>
            <a className="achievement-press-link" href="/images/achievements/newstrail-macao-2026.jpeg" target="_blank" rel="noopener noreferrer">Open newspaper clipping <ArrowUpRight size={18} aria-hidden="true" /><span className="achievement-sr-only"> (opens in a new tab)</span></a>
          </div>
          <a className="achievement-clipping" href="/images/achievements/newstrail-macao-2026.jpeg" target="_blank" rel="noopener noreferrer" aria-label="View the NewsTrail newspaper clipping in a new tab">
            <img src="/images/achievements/newstrail-macao-2026.jpeg" alt="NewsTrail Campus Buzz newspaper report about Bishop Cotton Boys’ School’s international robotics achievement" width="932" height="1600" loading="lazy" />
          </a>
        </section>
      </article>
    </main>
  );
}
