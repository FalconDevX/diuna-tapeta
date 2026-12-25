# Diuna – animowane tapety

Samotna postać przemierza pustynię, a jej ślady powoli znikają w piasku. Darmowa animowana tapeta na monitor i telefon. Zapętla się bez widocznego łączenia.

![Podgląd](media/czerwona-16x9.jpg)

**Strona z podglądem: https://diuna-tapeta.vercel.app**

## Pobieranie

Wszystkie pliki są w [wydaniu v1.0](https://github.com/FalconDevX/diuna-tapeta/releases/tag/v1.0). H.264, HEVC i AV1 to **animowane** tapety (filmy). PNG to tapety **statyczne** (nieruchome obrazy). Każda wersja kolorów (czerwona i klasyczna) ma:

| Ekran | Film H.264 (MP4) | Film HEVC (MP4) | Film AV1 (WebM) | Statyczny obraz (PNG) |
|---|---|---|---|---|
| 32:9 | 3840×1080, 2560×720 | 5120×1440 | 5120×1440 | 5120×1440 |
| 21:9 | 3440×1440, 2560×1080 | – | – | 3440×1440 |
| 16:9 | 3840×2160, 2560×1440, 1920×1080 | 3840×2160 | 3840×2160 | 3840×2160 |
| 16:10 | 2880×1800, 2560×1600, 1920×1200 | – | – | 2880×1800 |
| 3:2 | 2880×1920, 2256×1504 | – | – | 2880×1920 |
| 4:3 | 2732×2048, 2048×1536 | – | – | 2732×2048 |
| Telefon | 1170×2532, 1080×2400, 1080×1920 | – | – | 1170×2532, 1080×2400 |

H.264 działa prawie wszędzie. HEVC i AV1 wymagają nowszej karty graficznej.

## Strona

Zwykły HTML, bez budowania. `python zbuduj_liste.py <folder z tapetami>` odświeża listę plików w `pliki.js` (potrzebny `ffprobe`).

Tekstury piasku: [ambientCG](https://ambientcg.com), CC0. Scena zrobiona w Blenderze.
