import { readFileSync, writeFileSync } from "node:fs";
import { analyze, chartSvg, demoPayload } from "./core.ts";
import { servir, VERSAO } from "./servidor.ts";
const cmd = process.argv[2] || "demo";
if (cmd === "--version" || cmd === "version") console.log("ara1553 " + VERSAO);
else if (cmd === "demo") console.log(JSON.stringify(analyze(demoPayload()), null, 2));
else if (cmd === "build") {
  const file = process.argv[3];
  if (!file) { console.error("usage: ara1553 build exemplo/request.json"); process.exit(2); }
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(file, "utf-8"))), null, 2));
} else if (cmd === "grafico") {
  const out = process.argv[3] || "assets/grafico.svg";
  writeFileSync(out, chartSvg()); console.log("wrote " + out);
} else if (cmd === "serve") servir();
else { console.error("usage: ara1553 demo|build <file>|grafico [out]|serve|--version"); process.exit(2); }
