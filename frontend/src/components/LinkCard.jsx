export default function LinkCard({ link, onDelete }) {
  return (
    <div className="link-card">
      <div>
        <strong>Code:</strong> {link.code} <br />
        <strong>URL:</strong> <a href={link.target_url} target="_blank">{link.target_url}</a><br />
        <strong>Clicks:</strong> {link.clicks}<br />
        <strong>Last Clicked:</strong> {link.last_clicked || "Never"}
      </div>
      <div className="card-actions">
        <button onClick={() => onDelete(link.code)}>Delete</button>
        <a href={`/stats/${link.code}`}><button>View Stats</button></a>
      </div>
    </div>
  );
}
