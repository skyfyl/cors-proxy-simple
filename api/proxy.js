export default async function handler(req, res) {
    const targetUrl = req.query.url;
    if (!targetUrl) {
      res.status(400).send("Missing url parameter");
      return;
    }
  
    try {
      const response = await fetch(targetUrl);
      const body = await response.text();
  
      // 添加 CORS 头
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "*");
  
      res.send(body);
    } catch (err) {
      res.status(500).send("Fetch error: " + err.message);
    }
  }
  