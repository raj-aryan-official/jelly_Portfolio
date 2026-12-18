import React from "react";
import { useJellyPointer } from "../utils/motion.js";
import Icon from "./Icon.jsx";
import Jelly from "./Jelly.jsx";
import { downloadContact } from "../utils/vcard.js";

export default function ProfileCard({ profile }) {
  const card = useJellyPointer();
  const [status, setStatus] = React.useState("");
  function save() {
    try {
      downloadContact(profile);
      setStatus("Contact card ready. Check your downloads.");
    } catch {
      setStatus(
        "Download failed. Check contact details or try another browser.",
      );
    }
  }
  return (
    <article ref={card} className="profile-card" aria-labelledby="profile-name">
      <Jelly />
      <h1 id="profile-name">{profile.name}</h1>
      <p className="role">{profile.role}</p>
      <ul aria-label="Technical skills">
        {profile.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      <button className="download" onClick={save}>
        <Icon name="download" /> Download contact card
      </button>
      <div role="status">{status}</div>
    </article>
  );
}
