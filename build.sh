#!/usr/bin/env bash
# Rebuilds index.html from the numbered parts in build/ (p01_..., p02_..., in order). Run from anywhere.
set -e
cd "$(dirname "$0")"
cat $(ls build/p[0-9][0-9]_* | sort) > /tmp/ledger-body.html
python3 - <<'PY'
src=open('/tmp/ledger-body.html',encoding='utf-8').read()
i=src.index('</style>')+len('</style>')
head='<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<meta name="robots" content="noindex,nofollow">\n<meta name="description" content="Ledger Broker CRM: forex broker back office with one Inbox for every approval, live rule checks, Copilot and 32 business rules. Sample data only.">\n<meta name="theme-color" content="#06080B">\n'
open('index.html','w',encoding='utf-8').write(head+src[:i]+'\n</head>\n<body>'+src[i:]+'\n</body>\n</html>\n')
# artifact body: same page without the document wrapper (the artifact host adds it)
open('/tmp/ledger-artifact.html','w',encoding='utf-8').write(src)
print('index.html rebuilt,',len(head+src),'bytes')
PY
