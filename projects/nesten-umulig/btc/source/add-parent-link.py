from pathlib import Path
p=Path('/var/www/setai/projects/nesten-umulig/index.html')
s=p.read_text()
marker='<!-- btc-public-reference-link -->'
banner=marker+'''<aside style="position:relative;z-index:2;margin:0;padding:16px 24px;background:#231b16;border-bottom:1px solid #6f432e;text-align:center;font:14px/1.6 system-ui;color:#f3eee8"><strong>Ethereum avsluttet: 21 603 524 715 forsøk.</strong> <a style="color:#ffb497;text-decoration:underline;margin-left:12px" href="/projects/nesten-umulig/btc/">Åpne den nye BTC-statistikken ↗</a></aside>'''
if marker not in s:
    assert '</header>' in s
    p.write_text(s.replace('</header>','</header>'+banner,1))
