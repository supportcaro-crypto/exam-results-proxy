const BASE_URL = "https://exam.edu-access.net";

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  if (req.method === "OPTIONS") return res.status(200).end();

  const { examination_period_id, directorate_id, certificate_id } = req.query;

  try {
    const url = new URL(`${BASE_URL}/getTopStudent`);
    if (examination_period_id) url.searchParams.set("examination_period_id", examination_period_id);
    if (directorate_id) url.searchParams.set("directorate_id", directorate_id);
    if (certificate_id) url.searchParams.set("certificate_id", certificate_id);

    const r = await fetch(url.toString(), { headers: { Accept: "application/json" } });
    const data = await r.json();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ success: false, code: 500, message: "خطأ في الاتصال بالسيرفر" });
  }
};
