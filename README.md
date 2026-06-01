# Jatra 2025 — QR Volunteer Verifier

Event volunteer admin panel: JSON-driven roster, per-volunteer QR codes, scanner, public verify page, optional Firebase + EmailJS.

**Full setup:** see [SETUP.md](./SETUP.md)

```bash
npm install
npm run dev
```

Login: `caumas` / `Event@1234` · Edit volunteers: `src/data/example.json`

**After adding volunteers:** save JSON → dev auto-generates QRs → see [DATA-RELOAD.md](./DATA-RELOAD.md)
