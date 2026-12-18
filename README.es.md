# ARA 1817 · Visa and Document Checklist

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="72" alt="logo">

**Sella cada documento antes de que la frontera lo pida.**

Interfaz trilingüe (inglés por defecto, portugués, español) con selector EN/PT/ES visible y preferencia guardada en `localStorage`.

## Qué hace

Planificador de lista de documentos y visa de viaje: índice de preparación, documentos obligatorios faltantes, urgencia de plazos contra la salida, alerta de validez del pasaporte y recordatorio de fuentes oficiales.

## Demo (determinista, sin conexión, datos ficticios)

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

## Captura

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Cómo ejecutar

Requiere Node.js 22+. El servidor escucha solo en `127.0.0.1:18170` — sin cuenta, sin telemetría, sin red externa, cero dependencias (solo biblioteca estándar).

```console
./bin/ara1817 demo
./bin/ara1817 check exemplo/documentos.json
./bin/ara1817 grafico > assets/grafico.svg
./bin/ara1817 serve   # http://127.0.0.1:18170
make check
```

## API (solo local)

- `GET /api/health` → `{"ok":true,"agente":"ara1817","porta":18170}`
- `GET /api/demo` → deterministic demo result as JSON
- `POST /api/check` → JSON body like `exemplo/documentos.json`, JSON result

## Pruebas

```console
make check
```

Core logic, the trilingual dictionaries (same key set in EN/PT/ES), the linked READMEs, the deterministic demo and the chart diff are all covered.

## Privacidad

Todo funciona en tu máquina. Las entradas se calculan en memoria y nunca se envían a ningún sitio; no hay cuenta, telemetría, CDN ni peticiones externas.

## Límites honestos

Límites honestos: esta lista solo sigue ítems que tú enumeras. Las reglas de visa cambian y dependen de nacionalidad y destino — confirma siempre en fuentes oficiales del gobierno y el consulado. Esto no es asesoramiento legal.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
