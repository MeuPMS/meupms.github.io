#!/usr/bin/env bash
# Mede desempenho, acessibilidade, boas práticas e SEO (Lighthouse, mobile)
# nos temas ESCURO e CLARO, para as principais páginas do build local.
# Uso: bash scripts/medir-desempenho.sh [pagina ...]   (ex.: planos/ contato/)
# Requer: Ruby/Jekyll, Node (npx), Python e Google Chrome.
set -e
cd "$(dirname "$0")/.."
CHROME_PATH="${CHROME_PATH:-/c/Program Files/Google/Chrome/Application/chrome.exe}"
export CHROME_PATH
PAGES=("$@"); [ ${#PAGES[@]} -eq 0 ] && PAGES=("" "recursos/" "integracoes/" "integracoes/google-hotel-ads/" "casos/" "planos/" "contato/" "privacidade/" "en/" "en/features/" "en/integrations/" "en/integrations/nfs-e/" "en/cases/" "en/plans/" "en/contact/" "en/privacy/")

bundle exec jekyll build >/dev/null
TMP="$(mktemp -d)"
cp -r _site "$TMP/escuro"; cp -r _site "$TMP/claro"
python - "$(cygpath -m "$TMP/claro")" <<'PY'
import glob,sys
root=sys.argv[1]
for p in glob.glob(root+"/**/*.html",recursive=True):
    s=open(p,encoding="utf-8").read()
    open(p,"w",encoding="utf-8").write(s.replace('var d = c === "dark" || (c === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);','var d = false;'))
js=root+"/assets/js/main.js"; s=open(js,encoding="utf-8").read()
open(js,"w",encoding="utf-8").write(s.replace('var resolved = choice === "system" ? (mq.matches ? "dark" : "light") : choice;','var resolved = "light";'))
PY
parar() { powershell -NoProfile -Command 'foreach($p in 4031,4032){ Get-NetTCPConnection -LocalPort $p -State Listen -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force } }' >/dev/null 2>&1 || true; }
parar
trap 'parar; rm -rf "$TMP" 2>/dev/null || true' EXIT
python -m http.server 4031 --directory "$(cygpath -m "$TMP/escuro")" >/dev/null 2>&1 & P1=$!
python -m http.server 4032 --directory "$(cygpath -m "$TMP/claro")" >/dev/null 2>&1 & P2=$!
sleep 3
curl -sf http://127.0.0.1:4031/ >/dev/null && curl -sf http://127.0.0.1:4032/ >/dev/null || { echo 'Servidor de teste não respondeu'; exit 1; }
OUT="$(cygpath -m "$TMP")"
for tema in escuro claro; do
  port=4031; [ $tema = claro ] && port=4032
  for pg in "${PAGES[@]}"; do
    n="${pg%/}"; n="${n:-home}"; n="${n//\//_}"
    npx -y lighthouse "http://127.0.0.1:$port/$pg" --only-categories=performance,accessibility,best-practices,seo \
      --chrome-flags="--headless=new --no-sandbox" --output=json --output-path="$OUT/${tema}_$n.json" --quiet >/dev/null 2>&1 || true
    python - "$OUT/${tema}_$n.json" "$tema" "${pg:-home}" <<'PY'
import json,sys
try: d=json.load(open(sys.argv[1]))
except Exception: print(f"{sys.argv[2]:6s} {sys.argv[3]:20s} ERRO ao medir"); raise SystemExit
sc={k:round(v["score"]*100) for k,v in d["categories"].items()}
a=d["audits"]
flag="" if min(sc.values())>=95 else "  <== ABAIXO DA META"
print(f'{sys.argv[2]:6s} {sys.argv[3]:20s} desemp {sc["performance"]:3d} acess {sc["accessibility"]:3d} boas {sc["best-practices"]:3d} seo {sc["seo"]:3d}  LCP {a["largest-contentful-paint"]["displayValue"]}  CLS {a["cumulative-layout-shift"]["displayValue"]}{flag}')
for k,v in a.items():
    if v.get("score") is not None and v["score"]<0.9 and v.get("scoreDisplayMode") in ("numeric","binary") and "insight" not in k:
        print("         falha:",k,"-",v["title"])
PY
  done
done
