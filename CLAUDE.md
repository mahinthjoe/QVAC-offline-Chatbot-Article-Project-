# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

QVAC Offline Chatbot — a cross-platform (iOS/Android/web) React Native app built with Expo and QVAC SDK. All LLM inference runs on-device; no cloud API calls are made during chat.

## Environment

- **OS**: Windows/PowerShell. Use PowerShell-compatible commands throughout.
- **Package manager**: pnpm (`pnpm@10.33.2`). Use `pnpm` not `npm` or `yarn`.
- **TypeScript** is used for all source files. Keep strict mode; do not disable it.

## Commands

```powershell
pnpm start                    # Expo dev server (Metro)
pnpm android                  # Run on Android device/emulator
pnpm ios                      # Run on iOS simulator
pnpm web                      # Run in browser
pnpm lint                     # Expo lint
pnpm prebuild:clean           # Clean native project rebuild
```

There is no test runner configured yet.

## Architecture

### Routing
File-based routing via **Expo Router** (not React Navigation directly). All routes live under `src/app/`. The entry is `src/app/index.tsx` (main chat screen); layout and providers are in `src/app/_layout.tsx`.

### Styling
**NativeWind v4** (Tailwind for React Native). Write class names with `className`, never inline `style` objects except where NativeWind can't reach (e.g., the `StyleSheet.create` block in `markdown.tsx`). Global CSS variables and Tailwind directives are in `src/global.css`. The Tailwind config extends a custom dark palette; the primary color is Tether Green `#009393` (mapped to `primary`).

### Theme
Forced dark mode throughout. `src/lib/theme.ts` exports `NAV_THEME.dark` which is passed to the Expo Router `ThemeProvider` in `_layout.tsx`. Do not add a light-mode path.

### Component conventions
- CVA (`class-variance-authority`) for variant-based component APIs — see `src/components/ui/button.tsx`.
- `cn()` from `src/lib/utils.ts` (wraps `clsx` + `tailwind-merge`) for conditional/merged class names.
- Props interfaces are exported alongside the component.
- Cross-platform branches use `Platform.select()` or `Platform.OS` checks inline.

### QVAC SDK
`@qvac/sdk` drives offline inference. The `qvac/` directory at the root contains the addons manifest (`qvac/addons.manifest.json`) listing every capability bundle (LLM, embeddings, OCR, TTS, transcription, translation, diffusion, ONNX, native modules). The Expo plugin is wired in `app.json` via `@qvac/sdk/expo-plugin`. Read the QVAC docs before adding new addon integrations.

### State
Local React hooks only (`useState`, `useRef`, `useEffect`). No global store. Key state lives in `src/app/index.tsx`: `messages`, `input`, `isGenerating`, `isModelLoaded`, `isDownloading`, `downloadProgress`.

### Key files
| File | Purpose |
|------|---------|
| `src/app/_layout.tsx` | Root layout, ThemeProvider, Stack, PortalHost |
| `src/app/index.tsx` | Main chat screen |
| `src/components/chat-message.tsx` | Message bubble (user right, assistant left + avatar + copy) |
| `src/components/chat-input.tsx` | Text input + send button |
| `src/components/model-loader.tsx` | Full-screen model download/progress UI |
| `src/components/ui/` | Primitive UI (Button, Text, Card, Markdown) |
| `src/lib/theme.ts` | NAV_THEME color tokens |
| `src/lib/utils.ts` | `cn()` helper |
| `src/global.css` | Tailwind directives + HSL CSS variables |
| `tailwind.config.js` | NativeWind preset, extended color/radius tokens |
| `metro.config.js` | NativeWind Metro integration |
| `qvac/addons.manifest.json` | QVAC capability bundles |
