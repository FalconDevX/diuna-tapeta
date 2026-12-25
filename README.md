# Diuna – animowane tapety

Wędrowiec idzie po wydmie, a wiatr powoli zasypuje jego ślady. Animowana tapeta na pulpit, w pętli bez widocznego łączenia.

![Podgląd](media/czerwona-16x9.jpg)

**Strona z podglądem: https://diuna-tapeta.vercel.app**

## Pobieranie

Wszystkie pliki są w [wydaniu v1.0](https://github.com/FalconDevX/diuna-tapeta/releases/tag/v1.0). Każda wersja kolorów (czerwona i klasyczna) ma:

| Ekran | H.264 (MP4) | HEVC (MP4) | AV1 (WebM) | Obraz (PNG) |
|---|---|---|---|---|
| 32:9 | 3840×1080, 2560×720 | 5120×1440 | 5120×1440 | 5120×1440 |
| 16:9 | 3840×2160, 2560×1440, 1920×1080 | 3840×2160 | 3840×2160 | 3840×2160 |

H.264 działa prawie wszędzie. HEVC i AV1 wymagają nowszej karty graficznej.

## Strona

Zwykły HTML, bez budowania. `python zbuduj_liste.py <folder z tapetami>` odświeża listę plików w `pliki.js` (potrzebny `ffprobe`).

Tekstury piasku: [ambientCG](https://ambientcg.com), CC0. Scena zrobiona w Blenderze.
