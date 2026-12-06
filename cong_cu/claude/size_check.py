#!/usr/bin/env python3
"""Kiểm cỡ Idle và dáng đi của quái thường/Tinh Anh so với nhân vật chính.
Main cao 106 px sprite x 0,98 (HERO.SC gốc) = ~104 px thế giới. Mini-boss và trùm được to hơn.
Khung vung vũ khí không dùng để tính chiều cao thường trực của quái.
Chạy: python3 cong_cu/claude/size_check.py  (thoát mã 1 nếu có quái thường/Tinh Anh >= main)"""
import json,re,sys
from functools import lru_cache
from pathlib import Path
from PIL import Image
S=open('game/index.html',encoding='utf-8').read()
HERO=106*0.98
esp={}
m=re.search(r"const ESPR=\{(.*?)\};",S,re.S)
for k,n,v in re.findall(r"(\w+):\['(\w+)',([0-9.]+)\]",m.group(1)):esp[k]=(n,float(v))
for k,n,v in re.findall(r"ESPR\.(\w+)=\['(\w+)',([0-9.]+)\]",S):esp[k]=(n,float(v))
for k,n,v in re.findall(r"ESPR\[k\]=\[k,([0-9.]+)\]",S):pass
et={}
for k,body in re.findall(r"\n\s*(\w+):\{(name:'[^}]*)\}",S[S.index('const ET={'):S.index('const ET={')+3000]):et[k]=body
for k,body in re.findall(r"ET\.(\w+)=\{(name:[^}]*)\}",S):et[k]=body
box={'ambinh':(0,0,187,146)}
def vh(sp):
    im=Image.open(f'game/assets/{sp}_am.png' if sp!='ambinh' else 'game/assets/ambinh.png').convert('RGBA')
    if sp in box:im=im.crop(box[sp])
    b=im.getbbox();return b[3]-b[1]
atlas={}
for file in Path('game').glob('quai-*-atlas.js'):
    text=file.read_text(encoding='utf-8').strip()
    atlas.update(json.loads(text.split('{}, ',1)[1].removesuffix(');')))

@lru_cache(maxsize=None)
def standing_height(sprite):
    meta = atlas[sprite]
    path = Path('game') / meta['src'].split('?', 1)[0]
    with Image.open(path) as sheet:
        alpha = sheet.getchannel('A')
        w, h = meta['w'], meta['h']
        heights = []
        for state in ('idle', 'run'):
            for x, y in meta['anims'][state]['f']:
                bounds = alpha.crop((x, y, x + w, y + h)).getbbox()
                if bounds:
                    heights.append(bounds[3] - bounds[1])
    return max(heights) * meta['scale']

mapped={}
for table in re.findall(r'const QUAI_(?:THUONG|TINH_ANH)=\{([^}]+)\}',S):
    mapped.update(re.findall(r"(\w+):'([^']+)'",table))
bad=0
THULINH={'tacvuong','langvuong'}  # thủ lĩnh sự kiện chặn đường (Quỷ Tướng, Ma Khuyển Vương): được to hơn main như mini-boss
print(f'main = {HERO:.0f} px')
for k,body in sorted(et.items()):
    if k not in esp and k not in mapped:continue
    sp,sc=esp.get(k,('',0))
    if 'boss:1' in body or 'mini:1' in body or k in THULINH:continue
    if k in mapped:
        sp=mapped[k]
        h=standing_height(sp)
    else:
        try:h=vh(sp)*sc
        except OSError:continue
    lim=0.92 if (k in ('elite','quailiem')) else 0.85
    ok=h<=HERO*lim
    if not ok:bad+=1
    print(f'{"OK " if ok else "LON"} {k:12s} {sp:12s} {h:5.0f} px  (giới hạn {HERO*lim:.0f})')
for k,sp in sorted(mapped.items()):
    if k in et or k in THULINH: continue
    h=standing_height(sp)
    ok=h<=HERO*0.85
    bad+=not ok
    print(f'{"OK " if ok else "LON"} {k:12s} {sp:12s} {h:5.0f} px  (giới hạn {HERO*0.85:.0f})')
sys.exit(1 if bad else 0)
