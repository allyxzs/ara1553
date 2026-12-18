# ARA 1553 · FOIA Request Builder

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1553 logo" width="96">

> Solicita información pública con claridad y completitud.

## Qué hace

Redacta una solicitud completa de acceso a la información pública en EN/PT/ES, puntúa la completitud, enumera campos faltantes y estima la fecha de respuesta en días hábiles.

- **UI:** open folder request — dark premium dashboard, accent `#2dd4bf`, trilingual EN/PT/ES with selector and saved preference (English by default).
- **Stack:** TypeScript, standard library only, zero dependencies, local/private on `127.0.0.1:15530`.

## Demostración (sin conexión, datos ficticios, fecha de referencia 2026-12-18)

```bash
./bin/ara1553 demo
```

```json
{
  "agent": "ara1553",
  "language": "en",
  "completeness_score": 100,
  "checks": {
    "agency": true,
    "subject": true,
    "records": true,
    "format": true,
    "requester": true,
    "contact": true
  },
  "missing": [],
  "records_count": 3,
  "deadline_business_days": 20,
  "response_due_estimate": "2027-01-15",
  "letter": "To: City Transparency Office\nSubject: public information request — Contract and invoices for park lighting maintenance, 2025\n\nDear Sir or Madam,\n\nUnder the applicable public-information / freedom-of-information rules, I request access to the following records:\n1. Signed contract\n2. Monthly invoices 2025\n3. Inspection reports\n\nPreferred format: digital (PDF/CSV).\nI request a fee waiver / reduction where the law allows, as this request serves the public interest.\nPlease respond within the legal deadline; my planning estimate is 20 business days, by 2027-01-15.\n\nThank you for your attention.\nSincerely,\nMaria Silva\nmaria@example.org",
  "disclaimer": "Educational letter builder; not legal advice. Deadlines and forms vary — verify with the agency/official rules."
}
```

## Captura de pantalla

![print](assets/print.png)

## Gráfico generado por la propia herramienta

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1553 demo                        # offline demo
./bin/ara1553 build exemplo/request.json   # Entrada de ejemplo
./bin/ara1553 grafico assets/grafico.svg  # regenerate chart
./bin/ara1553 serve                       # http://127.0.0.1:15530
./bin/ara1553 --version
make check                               # tests + chart diff + demo + example
```

## API (solo local)

- `GET /api/health` → `{"ok":true,"agente":"ara1553","porta":15530}`
- `GET /api/demo` → demo report as JSON
- `POST /api/build` → JSON payload in, JSON report out (see `exemplo/request.json`)

## Pruebas

`make test` / `make check` — core logic, deterministic chart, trilingual page (same i18n keys in EN/PT/ES, selector, localStorage) and the three READMEs. CI on ubuntu-24.04 runs tests + demo + example + chart diff.

## Privacidad

Local y privado: el servidor escucha solo en `127.0.0.1`, solo biblioteca estándar, cero dependencias, sin red externa, sin CDN, sin telemetría. Sus datos nunca salen de su máquina.

## Límites honestos

Solo ayuda educativa de planificación — **no es asesoramiento legal** ni fuente oficial. Las normas electorales, de financiación de campañas, presupuesto, acceso a la información y proceso legislativo varían por jurisdicción y cambian; topes, plazos y formularios deben verificarse en la autoridad electoral/judicial/pública oficial o con un abogado cualificado. Razona solo sobre los datos que usted escribe; no busca nada ni prueba nada sobre el mundo real.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
