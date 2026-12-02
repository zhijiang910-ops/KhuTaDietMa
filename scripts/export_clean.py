#!/usr/bin/env python3
"""Release manifest + xuat asset sach.
Chi dong goi file THAT SU duoc game tham chieu (game/index.html + JS/CSS dang chay).
  python3 scripts/export_clean.py --sect all --dry-run      # xem bang trang thai, file thieu, file mo coi
  python3 scripts/export_clean.py --sect maoson              # ghi dist/MaoSon_FINAL_<ngay>.zip
  python3 scripts/export_clean.py --write-manifest           # cap nhat active_assets trong SECT_STATUS.json
Thoat ma 1 neu co file duoc tham chieu nhung khong ton tai tren dia.
"""
import argparse, datetime, glob, json, os, re, sys, zipfile, zlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GAME = os.path.join(ROOT, 'game')
ASSETS = os.path.join(GAME, 'assets')
MANIFEST = os.path.join(ROOT, 'SECT_STATUS.json')
IMG_EXT = ('.webp', '.png', '.jpg', '.jpeg', '.gif', '.svg')
# tien to ten file -> khoa phai
PREFIX = [('ms_', 'maoson'), ('tc_', 'thiencuong'), ('qc_', 'thiencuong'), ('ty_', 'tramyeu'), ('dh_', 'tramyeu'),
          ('cu2_', 'cuuu'), ('cu_', 'cuuu'), ('bc_', 'bachcot'), ('ps_', 'phasat'), ('tn_', 'truynguyet'), ('ch_', 'cauhon')]
CREST = {'maoson': 'maoson', 'thiencuong': 'thiencuong', 'tramyeu': 'tramyeu', 'phasat': 'phasat', 'cuuu': 'cuuu',
         'truynguyet': 'truynguyet', 'cauhon': 'cauhon', 'bachcot': 'bachcot'}
ZIPNAME = {'maoson': 'MaoSon', 'thiencuong': 'ThienCuong', 'tramyeu': 'TramYeuTy', 'cuuu': 'CuuU', 'bachcot': 'BachCot',
           'phasat': 'PhaSat', 'truynguyet': 'TruyNguyet', 'cauhon': 'CauHon', 'ui_hud': 'UiHud'}
ORDER = ['maoson', 'thiencuong', 'tramyeu', 'cuuu', 'bachcot', 'phasat', 'truynguyet', 'cauhon', 'ui_hud']
DEFAULT = {
    'maoson': ('FINAL_LOCKED', 'Mao Son (Kiem, tam xa). Q Du Long + Q2, F Bat Quai, C Linh Kiem, X Van Kiem, V, 4 noi tai.'),
    'thiencuong': ('FINAL_LOCKED', 'Thien Cuong (Quyen, do don/khong che). tc_p2_burst, tc_p4_claws la VFX noi tai dang ghi nhan nhung CHUA thay kich hoat khi thu (xem CLAUDE.md).'),
    'tramyeu': ('FINAL_LOCKED', 'Tram Yeu Ty (Dao). Goi ty100 do-xuong, Chay Mau cong don, X 2 nhip.'),
    'cuuu': ('IN_PROGRESS', 'Cuu U Tong: kit Nguyen Rua + Hap Hon Phien, dang tinh chinh.'),
    'bachcot': ('IN_PROGRESS', 'Bach Cot Uyen: dang khoa, so lieu tam.'),
    'phasat': ('IN_PROGRESS', 'Pha Sat (Thuong): dang khoa.'),
    'truynguyet': ('IN_PROGRESS', 'Truy Nguyet (Cung): dang tinh chinh.'),
    'cauhon': ('IN_PROGRESS', 'Cau Hon Dien (Song Liem): dang tinh chinh.'),
    'ui_hud': ('IN_PROGRESS', 'HUD, vong nut, khung ngam, icon trang thai, UI dung chung.'),
}


def read_sources():
    texts = {}
    for f in glob.glob(GAME + '/**/*', recursive=True):
        rel = os.path.relpath(f, GAME).replace('\\', '/')
        if not os.path.isfile(f) or rel.startswith('assets/'):
            continue
        if f.endswith(('.html', '.js', '.css', '.json', '.webmanifest')):
            texts[rel] = open(f, encoding='utf-8', errors='ignore').read()
    return texts


def strip_registration(s):
    """bo cac danh sach chi dang ky/dinh nghia (khong phai noi ve)."""
    for pat in [r"vfx:\[[^\]]*\]", r"icons:\[[^\]]*\]", r"sheets:\[[^\]]*\]", r"ver:\{[^}]*\}",
                r"hud:\[(?:\[[^\]]*\],?)*\]", r"\b[A-Za-z0-9_]+:\{w:\d+,h:\d+[^}]*\}"]:
        s = re.sub(pat, '', s)
    return s


def disk_images():
    out = []
    for f in glob.glob(ASSETS + '/**/*', recursive=True):
        if os.path.isfile(f) and f.lower().endswith(IMG_EXT):
            out.append(os.path.relpath(f, GAME).replace('\\', '/'))
    return sorted(out)


def scan():
    texts = read_sources()
    full = '\n'.join(texts.values())
    code = strip_registration(full)
    disk = disk_images()
    byname = {}
    for f in disk:
        byname.setdefault(os.path.splitext(os.path.basename(f))[0], []).append(f)
    # tien to dong: 'abc_' + ..., 'abc_${...}'
    dyn = set(re.findall(r"['\"`]([A-Za-z0-9_./\-]*?[_/\-])['\"`]\s*\+", code)) | set(re.findall(r"['\"`]([A-Za-z0-9_./\-]+)\$\{", code))
    dynp = {d.split('/')[-1] for d in dyn if len(d.split('/')[-1]) >= 3}
    tok = lambda n: re.search(r"(?<![A-Za-z0-9_])" + re.escape(n) + r"(?![A-Za-z0-9_])", code)
    active, dynamic, orphan = {}, {}, []
    for f in disk:
        base = os.path.basename(f)
        n = os.path.splitext(base)[0]
        if tok(n) or re.search(re.escape(f.split('assets/', 1)[-1]), code):
            active[f] = 'literal'
        elif any(n.startswith(px) and re.search(r"['\"]" + re.escape(n[len(px):]) + r"['\"]", code) for px in ('cu2_', 'qc_')):
            dynamic[f] = 'dynamic'  # cuV('ten') / ic:'q' ghep tien to cu2_ / qc_ luc chay
        elif n.endswith('_purple') and tok(n[:-7]):
            dynamic[f] = 'dynamic'  # ic + '_purple' (HUD doi icon Tim)
        elif not any(n.startswith(px) for px, _ in PREFIX) and any(n.startswith(p) for p in dynp):
            dynamic[f] = 'dynamic'  # file dung chung dung ten dong; file mang tien to phai bat buoc phai co tham chieu ro
        elif f.startswith('assets/ui/phai/') and re.match(r'.+_c\.png$', base):
            active[f] = 'crest'  # 'assets/ui/phai/'+k+'_c.png'
        elif f.startswith('assets/npc/'):
            dynamic[f] = 'dynamic'  # NPCIMG nap theo khoa NPC
        else:
            orphan.append(f)
    # tham chieu ma khong co file: duong dan literal va ten dang ky
    missing = set()
    for m in re.finditer(r"assets/[A-Za-z0-9_/\-]+\.(?:webp|png|jpg|jpeg|svg)", full):
        if not os.path.exists(os.path.join(GAME, m.group(0))):
            missing.add(m.group(0))
    reg = {}
    for m in re.finditer(r"\n ([a-z]+):\{icons:\[(.*?)\],vfx:\[(.*?)\]", full):
        names = re.findall(r"'([^']+)'", m.group(2) + m.group(3))
        reg[m.group(1)] = names
        for n in names:
            if n not in byname:
                missing.add('%s: %s (khong co file)' % (m.group(1), n))
    return dict(active=active, dynamic=dynamic, orphan=orphan, missing=sorted(missing), reg=reg, byname=byname)


def owner(f):
    base = os.path.basename(f)
    n = os.path.splitext(base)[0]
    if re.match(r'.+_c\.png$', base) and f.startswith('assets/ui/phai/'):
        k = n[:-2]
        return CREST.get(k)
    for p, k in PREFIX:
        if n.startswith(p):
            return k
    if f.startswith(('assets/ui/hud/', 'assets/ui/target/', 'assets/vfx/status/')):
        return 'ui_hud'
    return None  # dung chung khac (map, hero, wpn, npc...), khong thuoc phai nao


def load_manifest():
    if os.path.exists(MANIFEST):
        return json.load(open(MANIFEST, encoding='utf-8'))
    return {}


def build_groups(sc):
    groups = {k: [] for k in ORDER}
    shared = []
    for f in sorted(list(sc['active']) + list(sc['dynamic'])):
        o = owner(f)
        (groups[o] if o in groups else shared).append(f)
    return groups, shared


def write_manifest(groups, sc, today):
    old = load_manifest()
    out = {}
    for k in ORDER:
        st, note = DEFAULT[k]
        prev = old.get(k, {})
        out[k] = {
            'status': prev.get('status', st),
            'version': prev.get('version', today.replace('-', '.')),
            'last_updated': prev.get('last_updated', today),
            'notes': prev.get('notes', note),
            'active_assets': groups[k],
        }
        if prev.get('active_assets') != groups[k]:
            out[k]['last_updated'] = today
    json.dump(out, open(MANIFEST, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--sect', default='all')
    ap.add_argument('--dry-run', action='store_true')
    ap.add_argument('--write-manifest', action='store_true')
    a = ap.parse_args()
    today = datetime.date.today()
    sc = scan()
    groups, shared = build_groups(sc)
    if sc['missing']:
        print('LOI: tham chieu toi file KHONG TON TAI tren dia:')
        for m in sc['missing']:
            print('  -', m)
        sys.exit(1)
    man = write_manifest(groups, sc, today.isoformat()) if a.write_manifest or not os.path.exists(MANIFEST) else load_manifest()
    keys = ORDER if a.sect == 'all' else [a.sect]
    for k in keys:
        if k not in man:
            sys.exit('khong co phai: %s (co: %s)' % (k, ', '.join(ORDER)))
    kb = lambda L: sum(os.path.getsize(os.path.join(GAME, f)) for f in L) / 1024
    print('%-11s %-13s %-11s %5s %8s  %s' % ('phai', 'trang thai', 'version', 'file', 'KB', 'cap nhat'))
    for k in ORDER:
        m = man[k]
        print('%-11s %-13s %-11s %5d %8.0f  %s' % (k, m['status'], m['version'], len(groups[k]), kb(groups[k]), m['last_updated']))
    print('dung chung khac (map, hero, wpn, npc, ...): %d file, %.0f KB (khong thuoc phai nao, khong xuat theo phai)' % (len(shared), kb(shared)))
    print('file mo coi (bi BO QUA, khong bao gio xuat): %d file, %.0f KB' % (len(sc['orphan']), kb(sc['orphan'])))
    for f in sc['orphan']:
        print('   mo coi:', f, '%.0f KB' % (os.path.getsize(os.path.join(GAME, f)) / 1024), '[%s]' % (owner(f) or 'chung'))
    if a.dry_run:
        print('dry-run: khong ghi zip.')
        return
    os.makedirs(os.path.join(ROOT, 'dist'), exist_ok=True)
    stamp = today.strftime('%Y%m%d')
    for k in keys:
        st = man[k]['status'].replace('FINAL_LOCKED', 'FINAL').replace('IN_PROGRESS', 'WIP')
        files = groups[k]
        zp = os.path.join(ROOT, 'dist', '%s_%s_%s.zip' % (ZIPNAME[k], st, stamp))
        lines = []
        with zipfile.ZipFile(zp, 'w', zipfile.ZIP_DEFLATED) as z:
            for f in files:
                data = open(os.path.join(GAME, f), 'rb').read()
                z.writestr(f, data)
                lines.append('%08x  %7d  %s' % (zlib.crc32(data) & 0xffffffff, len(data), f))
            z.writestr('MANIFEST.txt', 'phai: %s\ntrang thai: %s\nversion: %s\n%d file (CRC32, byte, duong dan)\n%s\n' % (k, man[k]['status'], man[k]['version'], len(files), '\n'.join(lines)))
        with zipfile.ZipFile(zp) as z:
            bad = z.testzip()
            if bad:
                sys.exit('CRC loi: %s trong %s' % (bad, zp))
            crc = {i.filename: i.CRC for i in z.infolist()}
        for f in files:
            if crc[f] != (zlib.crc32(open(os.path.join(GAME, f), 'rb').read()) & 0xffffffff):
                sys.exit('CRC khong khop: ' + f)
        print('OK %s  (%d file, %.0f KB)' % (os.path.relpath(zp, ROOT), len(files), os.path.getsize(zp) / 1024))
        for f in files:
            print('   +', f)


if __name__ == '__main__':
    main()
