#!/usr/bin/env python3
"""Neue Version setzen:  python3 tools/version.py 7.3.3
Setzt die Nummer an allen Stellen und hängt sie an jede geladene Datei (kk.js?v=7.3.3),
damit kein Browser (auch nicht der in Instagram/TikTok) alte Dateien weiterverwendet.
Ohne Nummer: prüft nur, ob alles zusammenpasst."""
import re,sys,glob,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(R)
rd=lambda f:open(f,encoding='utf-8').read()
P=[('app/version.json',r'("v":\s*")([\d.]+)(")'),('app/kk.js',r"(VERSION:')([\d.]+)(')"),('app/sw.js',r"(const V=')([\d.]+)(')"),('site.js',r"(version:')([\d.]+)(')")]
TAG=re.compile(r'(<(?:script|link)\b[^>]*?\b(?:src|href)=")(?!https?:|//|data:)([^"?#]+\.(?:js|css))(?:\?v=[\d.]*)?(")')
pages=sorted(glob.glob('*.html')+glob.glob('app/*.html'))
if len(sys.argv)>1:
    v=sys.argv[1];assert re.fullmatch(r'\d+\.\d+\.\d+',v)
    for f,p in P:
        s,n=re.subn(p,lambda m:m[1]+v+m[3],rd(f),count=1);assert n==1,f
        open(f,'w',encoding='utf-8').write(s)
    for f in pages:
        s=rd(f);t=TAG.sub(lambda m:m[1]+m[2]+'?v='+v+m[3],s)
        if t!=s:open(f,'w',encoding='utf-8').write(t)
v=re.search(P[0][1],rd(P[0][0]))[2];bad=[]
for f,p in P:
    if re.search(p,rd(f))[2]!=v:bad.append(f)
for f in pages:
    for m in TAG.finditer(rd(f)):
        if '?v='+v not in m[0]:bad.append(f+': '+m[2])
if "const NEWS=[{v:'"+v+"'" not in rd('app/index.html'):bad.append('app/index.html: NEWS-Eintrag für '+v+' fehlt')
F=set(re.findall(r'"([^"]+)"',re.search(r'const FILES=\[(.*?)\]',rd('app/sw.js'),re.S)[1]))
for f in glob.glob('app/*.js')+glob.glob('app/*.html')+glob.glob('app/*.css'):
    b=os.path.basename(f)
    if b not in F and b!='sw.js':bad.append('app/sw.js FILES: '+b+' fehlt')
print(v,'OK' if not bad else 'FEHLER:\n  '+'\n  '.join(bad));sys.exit(bool(bad))
