# ARA 1817 · Visa and Document Checklist

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="72" alt="logo">

**Stamp every document before the border asks.**

Trilingual interface (English default, Português, Español) with a visible EN/PT/ES selector and the preference saved in `localStorage`.

## What it does

Travel document and visa checklist planner: readiness score, missing required documents, lead-time urgency against departure, passport validity warning and an official-sources reminder.

## Demo (deterministic, offline, fictional data)

```console
$ ./bin/ara1817 demo
{
  "destination": "Portugal (demo)",
  "daysUntil": 45,
  "stayDays": 12,
  "passportMonthsValid": 18,
  "passportOk": true,
  "readinessPct": 80,
  "requiredTotal": 5,
  "requiredDone": 4,
  "missing": [
    "Travel insurance"
  ],
  "urgent": [],
  "documents": [
    {
      "name": "Passport",
      "done": true,
      "required": true,
      "leadDays": 0,
      "urgent": false
    },
    {
      "name": "Visa / entry authorization",
      "done": true,
      "required": true,
      "leadDays": 30,
      "urgent": false
    },
    {
      "name": "Travel insurance",
      "done": false,
      "required": true,
      "leadDays": 7,
      "urgent": false
    },
    {
      "name": "Return ticket",
      "done": true,
      "required": true,
      "leadDays": 0,
      "urgent": false
    },
    {
      "name": "Proof of funds",
      "done": true,
      "required": true,
      "leadDays": 3,
      "urgent": false
    },
    {
      "name": "Vaccination record",
      "done": false,
      "required": false,
      "leadDays": 14,
      "urgent": false
    }
  ],
  "verdict": "almost",
  "recommendations": [
    "official",
    "copies"
  ]
}
```

## Screenshot

![print](assets/print.png)

## Chart

![grafico](assets/grafico.svg)

## How to run

Requires Node.js 22+. The server binds only to `127.0.0.1:18170` — no account, no telemetry, no external network, zero dependencies (standard library only).

```console
./bin/ara1817 demo
./bin/ara1817 check exemplo/documentos.json
./bin/ara1817 grafico > assets/grafico.svg
./bin/ara1817 serve   # http://127.0.0.1:18170
make check
```

## API (local only)

- `GET /api/health` → `{"ok":true,"agente":"ara1817","porta":18170}`
- `GET /api/demo` → deterministic demo result as JSON
- `POST /api/check` → JSON body like `exemplo/documentos.json`, JSON result

## Tests

```console
make check
```

Core logic, the trilingual dictionaries (same key set in EN/PT/ES), the linked READMEs, the deterministic demo and the chart diff are all covered.

## Privacy

Everything runs on your machine. Inputs are computed in memory and never sent anywhere; there is no account, telemetry, CDN or external request.

## Honest limits

Honest limits: this checklist only tracks items you list. Visa rules change and depend on nationality and destination — always confirm on official government and consulate sources. This is not legal advice.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
