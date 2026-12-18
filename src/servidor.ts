import { createServer } from "node:http";
import { analyze, demoPayload } from "./core.ts";
import { PAGE } from "./pagina.ts";
export const PORTA = 15530;
export const VERSAO = "1.0.0";
export function servir(porta: number = PORTA): void {
  const srv = createServer(async (req, res) => {
    const send = (code: number, body: string, type = "application/json") => {
      res.writeHead(code, { "Content-Type": type }); res.end(body);
    };
    try {
      if (req.method === "GET" && req.url === "/") return send(200, PAGE, "text/html; charset=utf-8");
      if (req.method === "GET" && req.url === "/api/health")
        return send(200, JSON.stringify({ ok: true, agente: "ara1553", porta: PORTA }));
      if (req.method === "GET" && req.url === "/api/demo")
        return send(200, JSON.stringify(analyze(demoPayload())));
      if (req.method === "POST" && req.url === "/api/build") {
        let raw = ""; for await (const chunk of req) raw += chunk;
        return send(200, JSON.stringify(analyze(JSON.parse(raw || "{}"))));
      }
      return send(404, JSON.stringify({ error: "not found" }));
    } catch (e) { return send(400, JSON.stringify({ error: String(e) })); }
  });
  srv.listen(porta, "127.0.0.1", () => console.log("ARA 1553 at http://127.0.0.1:" + porta + " (local only)"));
}
