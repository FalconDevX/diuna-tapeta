"""Tworzy pliki.js (lista plików do pobrania) z folderu z gotowymi tapetami: python zbuduj_liste.py <folder>"""
import json, pathlib, re, subprocess, sys
KOL = ["h264", "hevc", "av1", "obraz"]; out = []; czas = {}
for f in sorted(pathlib.Path(sys.argv[1]).glob("diuna-*")):
    kolor, form, w, h, kodek = re.fullmatch(r"diuna-(\w+)-(\d+x\d+|telefon)-(\d+)x(\d+)-(\w+)", f.stem).groups()
    i = json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=codec_name,width,height:format=duration", "-of", "json", str(f)]))
    s = i["streams"][0]
    assert (s["width"], s["height"]) == (int(w), int(h)) and s["codec_name"] == {"obraz": "png"}.get(kodek, kodek), (f, s)
    if kodek != "obraz": czas.setdefault(form, float(i["format"]["duration"]))
    out.append(dict(plik=f.name, kolor=kolor, format=form, w=int(w), h=int(h), kodek=kodek, bajty=f.stat().st_size))
for p in out: p["sek"] = round(czas[p["format"]], 1)
out.sort(key=lambda p: (p["kolor"], p["format"], KOL.index(p["kodek"]), -p["w"]))
pathlib.Path(__file__).with_name("pliki.js").write_text("const PLIKI=" + json.dumps(out, indent=1) + ";\n", encoding="utf-8")
print(len(out), "plików", sum(p["bajty"] for p in out) // 10**6, "MB")
