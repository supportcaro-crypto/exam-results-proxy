const BASE_URL = "https://exam.edu-access.net";

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  if (req.method === "OPTIONS") return res.status(200).end();

  const { exam_number, examination_period_id } = req.query;
  if (!exam_number) {
    return res.status(400).json({ success: false, code: 400, message: "رقم الاكتتاب مطلوب" });
  }

  try {
    const url = new URL(`${BASE_URL}/getResultCertificateStudent`);
    url.searchParams.set("exam_number", exam_number);
    if (examination_period_id) url.searchParams.set("examination_period_id", examination_period_id);

    const r = await fetch(url.toString(), { headers: { Accept: "application/json" } });
    const data = await r.json();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ success: false, code: 500, message: "خطأ في الاتصال بالسيرفر" });
  }
};
