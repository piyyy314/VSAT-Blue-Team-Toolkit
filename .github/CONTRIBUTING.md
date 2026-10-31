# Contributing to VSAT Blue Team Toolkit

Thank you for your interest in contributing to **VSAT Blue Team Toolkit & Quantum Oncology Engine**!

## Code of Conduct

All contributors are expected to uphold respectful, inclusive, and professional behavior when participating in this project.

## Development Workflow

1. **Fork the Repository** (`https://github.com/piyyy314/VSAT-Blue-Team-Toolkit`) and create your branch from `main`.
2. **Install Dependencies**: `npm install`
3. **Run Dev Environment**: `npm run dev`
4. **Ensure TypeScript Compliance**: Run `npm run lint` before submitting a Pull Request.
5. **Commit Message Guidelines**:
   - `feat(pqc): add ML-DSA signature verification`
   - `fix(entropy): auto-reseed TRNG pool on depletion`
   - `docs(readme): update live status badges`

## Security Guidelines

- Never hardcode private keys, API secrets, or credentials in commits.
- Ensure all PQC algorithms comply with NIST FIPS 203, 204, and 205 specifications.
- Ensure exported reports (PDF, Excel, Doc, CSV, JSON) pass input validation.

