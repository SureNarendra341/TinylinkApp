import { useState } from "react";
import LinkForm from "../components/LinkForm.jsx";
import { API_BASE } from "../api/api.js";

export default function Home() {
  const [newLink, setNewLink] = useState(null);

  return (
    <div className="container">
      <h1>TinyLink - Create Short Link</h1>
      <LinkForm onSuccess={setNewLink} />
      {newLink && (
        <div className="new-link">
          <p>Short link created:</p>
          <a href={`${API_BASE}/${newLink.code}`} target="_blank">
  {API_BASE}/{newLink.code}
  </a>
        </div>
      )}
    </div>
  );
}
