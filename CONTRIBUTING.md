# Contributing to Atoms-Demo

Thank you for your interest! Atoms-Demo is an AI-powered code generation platform built on LangGraph.

## How to Contribute

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Make your changes
4. Submit a Pull Request

## Development Setup

```bash
# Backend
cd backend && uv pip install -e . && python main.py

# Frontend
cd frontend && npm install && npm run dev
```

## Areas We Need Help

- **Agent Core Engine** (T5.2) - LLM integration
- **Code Generation Pipeline** (T5.3)
- **Memory System Integration** (T5.7) - memory-lancedb-pro
- **Frontend Polish** (T5.5, T5.6)
- **SSE Real-time Interaction** (T5.8)

## Code Style

- Python: Follow PEP 8, use type hints
- TypeScript: Strict mode, ESLint configured
- Commits: Conventional Commits format

## License

By contributing, you agree your contributions will be licensed under the MIT License.
