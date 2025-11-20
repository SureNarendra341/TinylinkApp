import { isValidUrl } from "../utils/validateUrl.js";
import {
  createLink,
  getAllLinks,
  getLinkByCode,
  deleteLink,
  incrementClick,
} from "../services/links.service.js";

// REGEX from assignment: [A-Za-z0-9]{6,8}
const CODE_PATTERN = /^[A-Za-z0-9]{6,8}$/;

export async function createLinkController(req, res) {
  const { url, code } = req.body;

  // Required fields
  if (!url || !code) {
    return res.status(400).json({ error: "URL and code are required" });
  }

  // Validate URL
  if (!isValidUrl(url)) {
    return res.status(400).json({ error: "Invalid URL" });
  }

  // Validate CODE FORMAT
  if (!CODE_PATTERN.test(code)) {
    return res.status(400).json({ error: "Invalid link code format" });
  }

  // Create link
  const result = await createLink({ url, code });

  if (result?.error) {
    return res.status(409).json({ error: result.error }); // duplicate code
  }

  return res.status(201).json(result);
}

export async function listLinksController(req, res) {
  const links = await getAllLinks();
  return res.json(links);
}

export async function linkStatsController(req, res) {
  const { code } = req.params;
  const link = await getLinkByCode(code);

  if (!link) {
    return res.status(404).json({ error: "Code not found" });
  }

  return res.json(link);
}

export async function deleteLinkController(req, res) {
  const { code } = req.params;
  const deleted = await deleteLink(code);

  if (!deleted) {
    return res.status(404).json({ error: "Code not found" });
  }

  return res.json({ success: true });
}

export async function redirectController(req, res) {
  const { code } = req.params;

  const link = await getLinkByCode(code);

  if (!link) {
    return res.status(404).send("Not Found");
  }

  await incrementClick(code);

  return res.redirect(302, link.target_url);
}

export function healthCheck(req, res) {
  res.json({ ok: true, version: "1.0" });
}
