import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getLinkStats } from "../api/api.js";

export default function Stats() {
  const { code } = useParams();
  const [link, setLink] = useState(null);

  useEffect(() => {
    const fetchLink = async () => {
      const data = await getLinkStats(code);
      setLink(data);
    };
    fetchLink();
  }, [code]);

  if (!link) return <p>Loading...</p>;

  return (
    <div className="container">
      <h1>Stats for {link.code}</h1>
      <p><strong>URL:</strong> <a href={link.target_url} target="_blank">{link.target_url}</a></p>
      <p><strong>Clicks:</strong> {link.clicks}</p>
      <p><strong>Created At:</strong> {new Date(link.created_at).toLocaleString()}</p>
      <p><strong>Last Clicked:</strong> {link.last_clicked ? new Date(link.last_clicked).toLocaleString() : "Never"}</p>
    </div>
  );
}
