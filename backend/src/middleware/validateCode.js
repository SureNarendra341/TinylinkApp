export function validateCode(req, res, next) {
  const { code } = req.params;
  const pattern = /^[A-Za-z0-9]{6,8}$/;

  if (!pattern.test(code)) {
    return res.status(400).json({ error: "Invalid link code format" });
  }
  next();
}
