const BASE_URL = "https://exam.edu-access.net";

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  if (req.method === "OPTIONS") return res.status(200).end();

  try {
    const r = await fetch(`${BASE_URL}/getDirectorateWithResults/4`, {
      headers: { Accept: "application/json" },
    });
    const data = await r.json();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ success: false, code: 500, message: "خطأ في الاتصال بالسيرفر" });
  }
};
