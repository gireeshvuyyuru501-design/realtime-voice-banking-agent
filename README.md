# Real-Time Voice Banking Agent

Conversational account assistance. This independent portfolio application combines a synthetic operations dataset, an Ollama-backed investigation workflow, and an enterprise React interface.

![Dashboard](docs/screenshots/01-dashboard.png)

## Technology

- React 19, TypeScript, Vite
- FastAPI, Pydantic
- Ollama (`qwen2.5:3b`)
- Synthetic data
- Playwright screenshot validation

## Run

Install Python 3.13, Node.js 24 and Ollama. Start Ollama, then run these commands from the project root in PowerShell.

```powershell
ollama pull qwen2.5:3b
.\setup.ps1
.\start.ps1
```

## Ports

- Frontend: http://localhost:5110
- Backend: http://localhost:8110/docs

## API

- `GET /health`
- `GET /api/overview`
- `POST /api/investigate`
- `GET /api/ollama`

## Demo question

> Duplicate Starbucks charges

## Architecture

```mermaid
flowchart LR
  User --> React
  React -->|REST| FastAPI
  FastAPI --> SyntheticData
  FastAPI --> Ollama
  Ollama --> FastAPI
```

## Screenshot gallery



[All five original captures](docs/screenshots/)

## Author

Girish Vuyyuru

- GitHub: https://github.com/gireeshvuyyuru501-design
- LinkedIn: https://www.linkedin.com/in/girish-genai-engineer/
- Portfolio: https://gireeshvuyyuru501-design.github.io/girish-ai-engineering-portfolio/

## License

MIT License. Copyright (c) 2026 Girish Vuyyuru.
