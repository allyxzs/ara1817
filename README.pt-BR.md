# ARA 1817 · Visa and Document Checklist

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="72" alt="logo">

**Carimbe cada documento antes que a fronteira peça.**

Interface trilíngue (inglês padrão, português, espanhol) com seletor EN/PT/ES visível e preferência salva em `localStorage`.

## O que faz

Planejador de checklist de documentos e visto de viagem: índice de prontidão, documentos obrigatórios faltantes, urgência de prazos contra a partida, alerta de validade do passaporte e lembrete de fontes oficiais.

## Demo (determinística, offline, dados fictícios)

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

## Print

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Como rodar

Requer Node.js 22+. O servidor escuta só em `127.0.0.1:18170` — sem conta, sem telemetria, sem rede externa, zero dependências (só biblioteca padrão).

```console
./bin/ara1817 demo
./bin/ara1817 check exemplo/documentos.json
./bin/ara1817 grafico > assets/grafico.svg
./bin/ara1817 serve   # http://127.0.0.1:18170
make check
```

## API (só local)

- `GET /api/health` → `{"ok":true,"agente":"ara1817","porta":18170}`
- `GET /api/demo` → deterministic demo result as JSON
- `POST /api/check` → JSON body like `exemplo/documentos.json`, JSON result

## Testes

```console
make check
```

Core logic, the trilingual dictionaries (same key set in EN/PT/ES), the linked READMEs, the deterministic demo and the chart diff are all covered.

## Privacidade

Tudo roda na sua máquina. As entradas são calculadas em memória e nunca enviadas a lugar nenhum; não há conta, telemetria, CDN nem requisição externa.

## Limites honestos

Limites honestos: este checklist só acompanha itens que você lista. Regras de visto mudam e dependem de nacionalidade e destino — confirme sempre em fontes oficiais do governo e do consulado. Isto não é orientação jurídica.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
