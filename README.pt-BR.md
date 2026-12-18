# ARA 1553 · FOIA Request Builder

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1553 logo" width="96">

> Peça informações públicas com clareza e completude.

## O que faz

Monta um pedido completo de acesso à informação pública em EN/PT/ES, pontua a completude, lista campos faltantes e estima a data de resposta em dias úteis.

- **UI:** open folder request — dark premium dashboard, accent `#2dd4bf`, trilingual EN/PT/ES with selector and saved preference (English by default).
- **Stack:** TypeScript, standard library only, zero dependencies, local/private on `127.0.0.1:15530`.

## Demonstração (offline, dados fictícios, data de referência 2026-12-18)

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

## Captura de tela

![print](assets/print.png)

## Gráfico gerado pela própria ferramenta

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1553 demo                        # offline demo
./bin/ara1553 build exemplo/request.json   # Entrada de exemplo
./bin/ara1553 grafico assets/grafico.svg  # regenerate chart
./bin/ara1553 serve                       # http://127.0.0.1:15530
./bin/ara1553 --version
make check                               # tests + chart diff + demo + example
```

## API (só local)

- `GET /api/health` → `{"ok":true,"agente":"ara1553","porta":15530}`
- `GET /api/demo` → demo report as JSON
- `POST /api/build` → JSON payload in, JSON report out (see `exemplo/request.json`)

## Testes

`make test` / `make check` — core logic, deterministic chart, trilingual page (same i18n keys in EN/PT/ES, selector, localStorage) and the three READMEs. CI on ubuntu-24.04 runs tests + demo + example + chart diff.

## Privacidade

Local e privado: o servidor escuta só em `127.0.0.1`, só biblioteca padrão, zero dependências, sem rede externa, sem CDN, sem telemetria. Seus dados nunca saem da sua máquina.

## Limites honestos

Apenas auxílio educacional de planejamento — **não é aconselhamento jurídico** nem fonte oficial. Regras eleitorais, de financiamento de campanha, orçamento, acesso à informação e processo legislativo variam por jurisdição e mudam; tetos, prazos e formulários devem ser confirmados no órgão eleitoral/tribunal/autoridade pública oficial ou com advogado qualificado. Ele raciocina só sobre os dados que você digita; não busca nada e não prova nada sobre o mundo real.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
