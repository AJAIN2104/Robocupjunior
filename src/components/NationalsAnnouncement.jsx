import React, { useEffect, useRef } from "react";
import { ArrowUpRight, CalendarDays, MapPin, Trophy, X } from "lucide-react";
import { Link } from "react-router-dom";
import "./NationalsAnnouncement.css";

const registrationUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLScfrmK7BrrgTHLaq0RfnNZRsi3Gc1w8jDwgskMzO2_TyT12-g/viewform?usp=sharing&ouid=112172292433476031909";

export default function NationalsAnnouncement() {
  const dialogRef = useRef(null);
  const previousOverflow = useRef("");

  useEffect(() => {
    const dialog = dialogRef.current;
    previousOverflow.current = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow.current;
    };
  }, []);

  function closeAnnouncement() {
    dialogRef.current.close();
  }

  return (
    <dialog
      ref={dialogRef}
      className="nationals-announcement"
      aria-labelledby="nationals-announcement-title"
      aria-describedby="nationals-announcement-description"
      onClose={() => { document.body.style.overflow = previousOverflow.current; }}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeAnnouncement();
      }}
    >
      <div className="nationals-announcement-content">
        <button type="button" className="nationals-announcement-close" aria-label="Close announcement" onClick={closeAnnouncement} autoFocus>
          <X size={22} />
        </button>
        <div className="nationals-announcement-icon"><Trophy size={34} /></div>
        <p className="nationals-announcement-badge"><span /> Registration is live</p>
        <h2 id="nationals-announcement-title">Bengaluru Nationals <span>2027 is calling!</span></h2>
        <p id="nationals-announcement-description" className="nationals-announcement-copy">
          Bring your robot. Bring your team. Take on the national stage at RoboCup Junior India. Registration is now open!
        </p>
        <div className="nationals-announcement-details">
          <span><CalendarDays size={18} /> 9–10 January 2027</span>
          <span><MapPin size={18} /> Knowledge Habitat School, Bengaluru</span>
        </div>
        <div className="nationals-announcement-actions">
          <a className="nationals-announcement-register" href={registrationUrl} target="_blank" rel="noopener noreferrer">
            Register Now <ArrowUpRight size={18} />
          </a>
          <Link className="nationals-announcement-more" to="/nationals" onClick={closeAnnouncement}>
            View Event Details <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </dialog>
  );
}