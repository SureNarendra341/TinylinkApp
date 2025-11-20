import { useEffect, useState } from "react";
import { getAllLinks, deleteLink } from "../api/api.js";
import LinkCard from "../components/LinkCard.jsx";

export default function Dashboard() {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLinks = async () => {
    setLoading(true);
    const data = await getAllLinks();
    setLinks(data);
    setLoading(false);
  };

  const handleDelete = async (code) => {
    await deleteLink(code);
    fetchLinks();
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  return (
    <div className="container">
      <h1>Dashboard</h1>
      {loading ? <p>Loading...</p> :
        links.length === 0 ? <p>No links yet</p> :
        links.map(link => <LinkCard key={link.code} link={link} onDelete={handleDelete} />)
      }
    </div>
  );
}
