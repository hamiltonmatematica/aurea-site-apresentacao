#!/bin/zsh
# Inicia uma prévia local em uma porta livre e abre o navegador do Mac.
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
cd -- "${0:A:h}" || exit 1

if ! command -v node >/dev/null 2>&1; then
  print "É necessário ter o Node.js 22 ou superior instalado para iniciar a prévia."
  read -r "?Pressione Enter para fechar."
  exit 1
fi

aurea_log=$(mktemp -t aurea-preview)
AUREA_PORT=0 node scripts/dev.mjs >"$aurea_log" 2>&1 &
aurea_pid=$!
trap 'kill "$aurea_pid" 2>/dev/null; rm -f "$aurea_log"' EXIT
trap 'exit 0' INT TERM

aurea_url=""
for aurea_attempt in {1..60}; do
  aurea_url=$(sed -n 's/^Local: //p' "$aurea_log" | head -n 1)
  if [[ -n "$aurea_url" ]]; then
    break
  fi
  if ! kill -0 "$aurea_pid" 2>/dev/null; then
    cat "$aurea_log"
    read -r "?Não foi possível iniciar a prévia. Pressione Enter para fechar."
    exit 1
  fi
  sleep 0.2
done

cat "$aurea_log"
if [[ -n "$aurea_url" ]]; then
  /usr/bin/open "$aurea_url"
  print "\nO site do Áurea está aberto no navegador."
  print "Mantenha esta janela aberta enquanto navega. Para encerrar, pressione Control + C."
else
  print "A prévia está demorando para iniciar. Verifique a saída acima."
fi
wait "$aurea_pid"
