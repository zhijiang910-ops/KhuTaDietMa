# Đóng gói bộ tham chiếu VFX cho Gemini. python3 -I build_pack.py <maoson|thiencuong> <thư mục video đã quay> <thư mục ra>
# Chỉ đọc game/ (không sửa). Kiểm tra: mp4 phát được (ffprobe), ảnh mở được, mọi file được tài liệu nhắc tới đều tồn tại.
import sys,os,re,json,shutil,hashlib,subprocess,zipfile,datetime
sys.path.insert(0,os.path.dirname(__file__))
from PIL import Image
SECT,REC,OUT=sys.argv[1:4]
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))
G=os.path.join(ROOT,'game')
COMMIT=subprocess.check_output(['git','-C',ROOT,'rev-parse','--short','HEAD']).decode().strip()
if SECT=='maoson':
    import inv_data as D;INV=D.MS;NOV=D.MS_NOVFX;NAME='MAO SƠN PHÁI';ZIP='KTDM_MAO_SON_VFX_REFERENCE';PFX=('ms_',);ICON_DIR='ui/maoson'
else:
    import inv_data_tc as D;INV=D.TC;NOV=D.TC_NOVFX;NAME='THIÊN CƯƠNG MÔN';ZIP='KTDM_THIEN_CUONG_VFX_REFERENCE';PFX=('tc_','qc_');ICON_DIR='ui/quyen'
PK=os.path.join(OUT,ZIP);shutil.rmtree(PK,ignore_errors=True)
for d in ['ASSETS_ORIGINAL/vfx','ASSETS_ORIGINAL/icons','CONTACT_SHEETS','VIDEOS/GAMEPLAY','VIDEOS/ISOLATED','VIDEOS/SLOW_MOTION','VIDEOS/DEBUG','SOURCE_REFERENCES','ART_REFERENCES']:os.makedirs(os.path.join(PK,d))
problems=[]
# ---- 1. video + contact sheet
def cp_tree(src,dst):
    n=0
    if os.path.isdir(src):
        for f in sorted(os.listdir(src)):
            shutil.copy2(os.path.join(src,f),os.path.join(dst,f));n+=1
    return n
cnt={}
for sub in ['VIDEOS/GAMEPLAY','VIDEOS/ISOLATED','VIDEOS/SLOW_MOTION','VIDEOS/DEBUG','CONTACT_SHEETS']:cnt[sub]=cp_tree(os.path.join(REC,sub),os.path.join(PK,sub))
# ---- 2. asset gốc (sao chép nguyên byte, không ghi đè nguồn)
used=set()
for sk in INV:
    for c in sk['components']:
        for m in re.findall(r'([a-z0-9_]+\.(?:webp|png))',c['asset']):used.add(m)
assets=[]
for f in sorted(used):
    p=os.path.join(G,'assets/vfx',f)
    if not os.path.exists(p):problems.append('asset thiếu trong game: '+f);continue
    shutil.copy2(p,os.path.join(PK,'ASSETS_ORIGINAL/vfx',f));im=Image.open(p)
    assets.append(dict(file='ASSETS_ORIGINAL/vfx/'+f,size=list(im.size),mode=im.mode,bytes=os.path.getsize(p),sha256=hashlib.sha256(open(p,'rb').read()).hexdigest()[:16],frames=1,note='ảnh tĩnh 1 khung, không phải spritesheet'))
icons=[]
for f in sorted(os.listdir(os.path.join(G,'assets',ICON_DIR))):
    p=os.path.join(G,'assets',ICON_DIR,f);shutil.copy2(p,os.path.join(PK,'ASSETS_ORIGINAL/icons',f));im=Image.open(p);icons.append(dict(file='ASSETS_ORIGINAL/icons/'+f,size=list(im.size)))
# ---- 3. mã nguồn tham chiếu
src=open(os.path.join(G,'index.html'),encoding='utf-8').read().split('\n')
def find_fn(name):
    for i,l in enumerate(src):
        if l.startswith('function '+name+'(') or l.startswith('const '+name+'=') or l.startswith('async function '+name+'('):
            j=i+1
            while j<len(src) and (src[j].startswith(' ') or src[j].startswith('\t') or src[j]==''):j+=1
            return i+1,j
    return None
ex=['// Trích nguyên văn từ game/index.html (commit %s). KHÔNG chạy được riêng lẻ; chỉ để đọc thông số và thứ tự vẽ.\n'%COMMIT]
lines_map={}
fnset=[]
for sk in INV:
    for fn in sk['code']:
        m=re.match(r'([A-Za-z0-9_]+)',fn)
        if m and m.group(1) not in fnset:fnset.append(m.group(1))
for fn in fnset:
    r=find_fn(fn)
    if not r:continue
    a,b=r;lines_map[fn]=[a,b-1]
    ex.append('\n// ===== %s  (game/index.html dòng %d–%d) =====\n'%(fn,a,b-1))
    ex.extend(l+'\n' for l in src[a-1:b-1])
kit_re=re.compile(r"^  \{id:'(%s)'"%('k0|k1|k2|k3|k6|k_ward|k_bind|linhphu|ms_pas\\d_\\w+' if False else ''))
open(os.path.join(PK,'SOURCE_REFERENCES/code_excerpts.js'),'w',encoding='utf-8').write(''.join(ex))
# phần kit (định nghĩa kỹ năng)
kitkey='kiem:' if SECT=='maoson' else 'quyen:'
ks=None
for i,l in enumerate(src):
    if re.match(r"^ ?  ?%s\s*\{name"%kitkey,l) or (l.strip().startswith(kitkey) and 'name:' in l and i>8000):ks=i;break
open(os.path.join(PK,'SOURCE_REFERENCES/README.md'),'w',encoding='utf-8').write('# Tham chiếu mã nguồn\n\n- `code_excerpts.js`: trích nguyên văn các hàm vẽ/xuất chiêu (tên hàm + số dòng trong game/index.html, commit `%s`).\n- Mọi VFX của phái này là ẢNH TĨNH; chuyển động do code canvas: dịch, xoay, co giãn, độ mờ.\n- Toàn bộ game là MỘT file game/index.html; dòng ở đây có thể lệch khi file đổi, hãy tin tên hàm.\n'%COMMIT)
# ---- 4. kiểm kê JSON
media={}
for sub in ['GAMEPLAY','ISOLATED','SLOW_MOTION','DEBUG']:media[sub]=sorted(os.listdir(os.path.join(PK,'VIDEOS',sub)))
sheets=sorted(os.listdir(os.path.join(PK,'CONTACT_SHEETS')))
inv=[]
for sk in INV:
    e=dict(sk);e['code_lines']={}
    for fn in sk['code']:
        m=re.match(r'([A-Za-z0-9_]+)',fn)
        if m and m.group(1) in lines_map:e['code_lines'][m.group(1)]=lines_map[m.group(1)]
    i=sk['id'];md=sk['media']
    e['files']=dict(isolated=[f'VIDEOS/ISOLATED/{x}' for x in media['ISOLATED'] if x.startswith(i)],slow_motion=[f'VIDEOS/SLOW_MOTION/{x}' for x in media['SLOW_MOTION'] if x.startswith(i)],debug=[f'VIDEOS/DEBUG/{x}' for x in media['DEBUG'] if x.startswith(i)],contact_sheets=[f'CONTACT_SHEETS/{x}' for x in sheets if x.startswith(i)])
    for ex_id in md.get('extra',[]):
        e['files']['isolated']+= [f'VIDEOS/ISOLATED/{x}' for x in media['ISOLATED'] if x.startswith(ex_id)]
        e['files']['slow_motion']+=[f'VIDEOS/SLOW_MOTION/{x}' for x in media['SLOW_MOTION'] if x.startswith(ex_id)]
        e['files']['debug']+=[f'VIDEOS/DEBUG/{x}' for x in media['DEBUG'] if x.startswith(ex_id)]
        e['files']['contact_sheets']+=[f'CONTACT_SHEETS/{x}' for x in sheets if x.startswith(ex_id)]
    inv.append(e)
doc=dict(package=ZIP,sect=NAME,status='REFERENCE READY FOR ART REMASTER (không phải VFX APPROVED)',source_commit=COMMIT,generated=datetime.date.today().isoformat(),
 note='Mọi VFX là ảnh tĩnh webp (1 khung); chuyển động do code canvas. Số liệu đọc trực tiếp từ game/index.html. Toạ độ: 1 đơn vị = 1 px thế giới; người chơi cao ~104 px; P.y là CHÂN, ngực = P.y−52. 100% Công Phép = 20 power (qcP).',
 counts=dict(skills_with_vfx=len(INV),without_vfx=len(NOV),assets_original=len(assets),icons=len(icons),videos={k:len(v) for k,v in media.items()},contact_sheets=len(sheets)),
 skills=inv,skills_without_own_vfx=NOV,assets=assets,icons=icons)
json.dump(doc,open(os.path.join(PK,'VFX_INVENTORY.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=1)
# ---- 5. ART_REFERENCES
AR=os.path.join(PK,'ART_REFERENCES')
def cp(src_rel,dst_rel):
    s=os.path.join(ROOT,src_rel)
    if os.path.exists(s):
        d=os.path.join(AR,dst_rel);os.makedirs(os.path.dirname(d),exist_ok=True);shutil.copy2(s,d);return True
    problems.append('art ref thiếu: '+src_rel);return False
cp('ART_DIRECTION_V2_AUDIT.md','ART_DIRECTION_V2_AUDIT.md')
ai=open(os.path.join(ROOT,'AI_RULES.md'),encoding='utf-8').read();m=re.search(r'## 9\. ART DIRECTION V2.*?(?=\n## 1[0-9]\.)',ai,re.S)
open(os.path.join(AR,'AI_RULES_muc9_ART_DIRECTION_V2.md'),'w',encoding='utf-8').write(m.group(0) if m else '(không trích được)')
m2=re.search(r'## 14\. ART DIRECTION LOCK.*?(?=\n## 16\.)',open(os.path.join(ROOT,'ART_PRODUCTION_MASTER.md'),encoding='utf-8').read(),re.S)
open(os.path.join(AR,'ART_PRODUCTION_MASTER_muc14_ART_DIRECTION_LOCK.md'),'w',encoding='utf-8').write(m2.group(0) if m2 else '(không trích được)')
hm=cp('game/assets_v2/huyen_mac/huyen_mac_v2_master_idle.png','HuyenMac/huyen_mac_v2_master_idle.png')
a1=cp('nguon/master_amgioi/ht_a1/MASTER.png','HoangThon/A1_NgoaiVi_MASTER.png');a2=cp('nguon/master_amgioi/ht_a2/MASTER.png','HoangThon/A2_NoiVi_MASTER.png')
cp('HT_A2_TECH_STANDARD.md','HoangThon/HT_TECH_STANDARD.md')
open(os.path.join(AR,'README.md'),'w',encoding='utf-8').write('''# ART_REFERENCES: tài liệu mỹ thuật mới đã có sẵn trong repo

| Mục | Trạng thái | Ghi chú |
|---|---|---|
| Art Direction V2 (Huyền Thiết Trấn Ma) | CÓ (đã trích) | `ART_DIRECTION_V2_AUDIT.md`, `AI_RULES_muc9_ART_DIRECTION_V2.md`, `ART_PRODUCTION_MASTER_muc14_ART_DIRECTION_LOCK.md`. V2 là hướng chính thức nhưng đang THỬ NGHIỆM (V1 vẫn mặc định). |
| Huyền Mặc V3.18 | **KHÔNG CÓ trong repo** | Repo chỉ có Huyền Mặc V2 idle (256×256, cao 200 px, 1 khung đứng): `HuyenMac/huyen_mac_v2_master_idle.png`. Không tự tạo V3.18; cần chủ game gửi. |
| Hoang Thôn Ngoại Vi (Ải 1) | CÓ | `HoangThon/A1_NgoaiVi_MASTER.png` (1670×942) |
| Hoang Thôn Nội Vi (Ải 2) | CÓ | `HoangThon/A2_NoiVi_MASTER.png` (1672×941) |
| Đào Mộc Kiếm | **Pending, chưa nghiệm thu** | Không có file trong repo. Video trong gói này dùng vũ khí mặc định của game hiện tại (kiếm Thanh Phong / quyền không vũ khí), KHÔNG phải chuẩn chính thức. |

**Lưu ý:** các asset trên là tham chiếu phong cách MỚI. VFX cũ trong gói này chỉ là chuẩn về chức năng, chuyển động và gameplay, KHÔNG phải chuẩn mỹ thuật mới. Nhân vật trong video là nhân vật hiện hành của game (bản cũ ~106 px), chưa phải Huyền Mặc.
''')
# ---- 6. tài liệu
def kind_vn(k):return dict(basic='Đánh thường',active='Chủ động',ult='Đại chiêu',auto='Tự kích hoạt (Auto)',passive='Nội tại',dash='Lướt',ward='Hộ thể').get(k,k)
L=[]
L.append(f'# GEMINI_VFX_REFERENCE · {NAME}\n')
L.append(f'Tài liệu tham chiếu VFX HIỆN TẠI của {NAME} để nâng cấp mỹ thuật theo Art Direction V2 (Huyền Thiết Trấn Ma). Đọc xong tài liệu này, xem video và contact sheet là đủ để hiểu mọi hiệu ứng, KHÔNG cần GitHub hay mã nguồn. Trạng thái: **REFERENCE READY FOR ART REMASTER** (chưa phải VFX APPROVED). Nguồn: commit `{COMMIT}`.\n')
L.append('## 0. Cách đọc gói này\n')
L.append('- **VFX cũ chỉ là chuẩn về CHỨC NĂNG, CHUYỂN ĐỘNG và GAMEPLAY**, không phải chuẩn mỹ thuật. Hình dáng, màu, chất liệu, độ sáng, hoa văn đều được phép thiết kế lại theo Art Direction V2. Mục "Bắt buộc giữ" và "Được phép thiết kế lại" của từng hiệu ứng là ranh giới.')
L.append('- **Mọi VFX của phái này là ẢNH TĨNH** (webp, 1 khung, KHÔNG phải spritesheet). Chuyển động (bay, xoay, co giãn, mờ dần, nhấp nháy) do code canvas tạo ra từ ảnh đó. Vì vậy Gemini có thể giao lại ảnh tĩnh mới cùng tỉ lệ + code chuyển động giữ nguyên, hoặc đề xuất sheet nhiều khung nếu muốn, nhưng phải giữ timing ở mục Timeline.')
L.append('- **Đơn vị:** 1 đơn vị = 1 pixel thế giới. Nhân vật cao ~104 px (chân tại P.y, ngực tại P.y−52). Camera mặc định phóng 1×–2× tuỳ màn hình; video quay ở 1280×720, zoom "Vừa" (1×), riêng ISOLATED của chiêu dài (X Mao Sơn) dùng zoom "Xa" (0,75×) để thấy trọn hiệu ứng.')
L.append('- **Thứ tự lớp vẽ** (dưới → trên): nền/decal mặt đất → thực thể (quái, người chơi) → lớp fx và đạn → số sát thương/ấn trên đầu → HUD. Vài hiệu ứng được tách hai nửa (sau và trước nhân vật) để KHÔNG che người chơi; đây là yêu cầu gameplay (đọc được nhân vật).')
L.append('- **Hai kiểu vẽ:** ảnh webp (có thể thay) và nét/hạt vẽ bằng code (cột "(nét canvas)" / "(part)"). Phần vẽ bằng code là hiệu ứng thật, có trong video, nhưng không có asset để xuất.')
L.append('- **100% Công Phép = 20 sát thương gốc** (qcP). Số % trong tài liệu là hệ số của kỹ năng, chưa cân bằng cuối cùng.\n')
L.append('## Video đi kèm\n')
L.append('| Thư mục | Nội dung |\n|---|---|\n| `VIDEOS/GAMEPLAY/` | Showcase trong map Lịch Luyện thật, có HUD, quái thật, một mục tiêu và nhiều mục tiêu, tên kỹ năng ở đáy màn hình |\n| `VIDEOS/ISOLATED/` | Từng hiệu ứng trên nền xám trung tính có lưới 50/100 px, không HUD; tên + ID + thời gian (giây) ở góc; có bản `_multi` cho chiêu diện rộng |\n| `VIDEOS/SLOW_MOTION/` | 0,25× (hoặc 0,5×) với cùng cảnh: mô phỏng chạy với bước thời gian nhỏ hơn rồi ghi từng khung thật (không nội suy) |\n| `VIDEOS/DEBUG/` | Cùng cảnh có lớp debug: vòng xanh lá = chân người chơi, lục lam = neo ngực/điểm vẽ, cam = hitbox quái (cọc), đỏ = đạn + quỹ đạo, **vàng = phạm vi sát thương thực tế**, trắng = HIT event (kèm số sát thương và thời điểm) |\n| `CONTACT_SHEETS/` | Bảng ảnh trích từ chính video ISOLATED tại các mốc thời gian ghi sẵn trên từng ô |\n')
L.append('Tất cả video MP4 H.264 60 FPS, mỗi khung là một khung mô phỏng thật của game (đồng hồ ảo), không nội suy. Quái trong video là **cọc tập** (đứng yên, không đánh trả) để tách bạch hiệu ứng; showcase GAMEPLAY dùng quái thật.\n')
if SECT=='maoson':
    L.append('## 1. Bản sắc chiến đấu của Mao Sơn Phái\n')
    L.append('Đạo sĩ **tầm xa**, ngự kiếm và phù chú. Màu nhận diện hiện tại: **thanh đồng #488E7F + vàng bùa #F2C95C + đỏ chu sa #C83E2B**. Cơ chế riêng: **Linh Phù Ấn** (dán lên quái, tối đa 3 tầng, kích nổ bằng chiêu), **Linh Kiếm** quay hộ thân, **cổng Bát Quái**. Mọi đòn đều bắn từ xa; nhân vật KHÔNG chạy lại gần quái. Cảm giác: nhanh, sắc, nhiều lớp lá bùa và kiếm khí, ấn nổ giòn.\n')
    L.append('### Đối chiếu combo đánh thường MỚI (A Kiếm Chỉ · B Phù Tiễn · C Ngự Kiếm) với VFX cũ\n')
    L.append('Combo mới **CHƯA tồn tại trong game/repo** (không có định nghĩa, ảnh hay video). Dưới đây chỉ nêu VFX cũ nào có thể tham chiếu; **không có VFX nào được tạo mới**.\n')
    L.append('| Nhịp mới | Trạng thái | Tham chiếu từ VFX cũ (đề xuất) |\n|---|---|---|\n| **A · Kiếm Chỉ** | **PENDING** (chưa có) | Đòn A hiện tại: một phi kiếm thẳng + chớp nòng `ms_f_shock` (video `ms_abc`). Tư thế "chỉ tay ra kiếm" tồn tại như KHUNG HOẠT ẢNH nhân vật (tư thế chỉ tay lúc X, sheet `hero_nam_ms_vk`), không phải VFX. |\n| **B · Phù Tiễn** | **PENDING** (chưa có) | Hoàng phù `ms_tal` (420×190) vẫn tồn tại: đi cùng đòn C, dẫn Q, bùa bay của F/C/X, và code đạn `mstal` còn trong `drawProj`. Bản cũ của B từng bắn 2 bùa lệch cung nhưng hiện đã đổi sang kiếm. Xem video `ms_abc` (C), `ms_c`, `ms_f`. |\n| **C · Ngự Kiếm** | **PENDING** (chưa có) | Q Du Long (kiếm cầm tay lượn cong, `ms_q`), Linh Kiếm quay hộ thân (`ms_auto2`) và đòn C hiện tại (kiếm lớn 142×65 + bùa, `ms_abc`). |\n')
    L.append('Đào Mộc Kiếm: Pending (chưa nghiệm thu). Video dùng vũ khí mặc định hiện hành, không phải Đào Mộc Kiếm.\n')
else:
    L.append('## 1. Bản sắc chiến đấu của Thiên Cương Môn\n')
    L.append('Võ sư **cận chiến đỡ đòn / khống chế** (bruiser-tank): quyền cước cương khí, khiên, phản chấn. Màu nhận diện hiện tại: **lửa đồng-cam + vàng nung + đỏ chu sa**, hình mẫu **Bạch Hổ** và **Bắc Đẩu**. Cơ chế riêng: **Ấn Chu Sa** (tối đa 3 tầng, kích nổ bằng F/C2/X), **Khiên** hấp thụ sát thương, **Kim Cang Hộ Thể**. Đòn đánh ở độ cao ngực, hướng theo góc đánh, mọi vùng sát thương tập trung quanh chân người chơi. Cảm giác: nặng, chắc, chấn động mặt đất.\n')
    L.append('Thiên Cương không có combo đánh thường mới đang chờ (chỉ Mao Sơn có yêu cầu đối chiếu).\n')
L.append('## 2. Danh sách hiệu ứng\n')
L.append('| ID | Loại | Tên | Video ISOLATED | Contact sheet |\n|---|---|---|---|---|')
for e in inv:
    iso=', '.join(os.path.basename(x) for x in e['files']['isolated']) or '(không có)'
    cs=', '.join(os.path.basename(x) for x in e['files']['contact_sheets']) or '(không có)'
    L.append(f"| `{e['id']}` | {kind_vn(e['kind'])} | {e['name']} | {iso} | {cs} |")
L.append('')
n=3
for e in inv:
    L.append(f"## {n}. {e['name']}\n");n+=1
    L.append(f"**ID:** `{e['id']}` · **Mã trong game:** `{e['skill_id']}` · **Loại:** {kind_vn(e['kind'])} · **Phím:** {e['hotkey']} · **Hồi chiêu:** {e['cd']} · **Nội lực:** {e['mp']}\n")
    L.append(f"**Chức năng trong gameplay:** {e['role']}\n")
    L.append(f"**Hiệu ứng đại diện cho hành động gì / vì sao tồn tại:** {e['represents']}\n")
    L.append(f"**Chuyển động:** {e['motion']}\n")
    L.append('**Các lớp hiệu ứng (thứ tự gần đúng từ dưới lên trên theo cột "Lớp"):**\n')
    L.append('| Thành phần | Asset gốc | Kích thước nguồn | Kích thước hiển thị | Hoà trộn | Độ trong suốt | Lớp vẽ | Thời lượng |\n|---|---|---|---|---|---|---|---|')
    for c in e['components']:
        a=c['asset'];L.append(f"| {c['name']} | {a} | {c['src_size']} | {c['display']} | {c['blend'].strip()} | {c['alpha']} | {c['layer']} | {c['timing']} |")
    L.append('\n**Timeline (giây, tính từ lúc bấm/kích hoạt):**\n')
    for t,txt in e['timeline']:L.append(f'- `{t}`: {txt}')
    d=e['damage']
    L.append(f"\n**Sát thương (gameplay thật):** vùng: {d['area']} · thời điểm: {d['timing']} · lượng/hiệu ứng: {d['amount']}\n")
    L.append(f"**Phạm vi hiển thị:** {e['visual_range']}\n")
    L.append('**BẮT BUỘC GIỮ NGUYÊN (gameplay):**\n'+'\n'.join('- '+x for x in e['must_keep'])+'\n')
    L.append('**ĐƯỢC PHÉP THIẾT KẾ LẠI (mỹ thuật):**\n'+'\n'.join('- '+x for x in e['may_redesign'])+'\n')
    f=e['files'];L.append('**Tài liệu đi kèm:** '+'; '.join(x for x in [('ISOLATED: '+', '.join('`'+p+'`' for p in f['isolated'])) if f['isolated'] else '', ('SLOW: '+', '.join('`'+p+'`' for p in f['slow_motion'])) if f['slow_motion'] else '', ('DEBUG: '+', '.join('`'+p+'`' for p in f['debug'])) if f['debug'] else '', ('Contact sheet: '+', '.join('`'+p+'`' for p in f['contact_sheets'])) if f['contact_sheets'] else ''] if x)+'\n')
    L.append('**Mã nguồn:** '+', '.join(f"`{k}` (dòng {v[0]}–{v[1]})" for k,v in e['code_lines'].items())+'\n')
    if e.get('new_combo_note'):L.append('> '+e['new_combo_note']+'\n')
L.append(f'## {n}. Nội tại / hiệu ứng KHÔNG có VFX riêng\n')
for x in NOV:L.append(f"- **{x['name']}** (`{x['id']}`): {x['note']}")
L.append('')
if SECT=='maoson':
    L.append('## Lưu ý quan trọng khi xem video\n\n- Trong video GAMEPLAY có thể thấy 2–3 **lưỡi liềm xanh trắng** quay quanh người: đó là **mã Hồi Phong cũ (zone `blades`)** vẫn bị gọi bởi nội tại, vẽ bằng nét dự phòng vì ảnh `hp_guard` đã xoá. Đây là VFX tồn dư, **không thuộc bộ Mao Sơn hiện hành**. Các video ISOLATED/SLOW/DEBUG đã **gỡ riêng zone này** (chỉ trong lúc quay) để không gây nhầm; video GAMEPLAY giữ nguyên hành vi thật của game.\n')
L.append('## Phụ lục: tệp ASSETS_ORIGINAL\n\n`ASSETS_ORIGINAL/vfx/` là bản sao NGUYÊN BYTE các ảnh webp gốc (xem kích thước và băm trong `VFX_INVENTORY.json`). `ASSETS_ORIGINAL/icons/` là icon kỹ năng gốc (HUD).\n')
open(os.path.join(PK,'GEMINI_VFX_REFERENCE.md'),'w',encoding='utf-8').write('\n'.join(L))
# GAMEPLAY_CONSTRAINTS
GC=[f'# GAMEPLAY_CONSTRAINTS · {NAME}\n','Những thông số GAMEPLAY mà bản VFX mới **không được làm thay đổi** (nếu đổi phải xin chủ game). Chi tiết đầy đủ từng hiệu ứng ở `GEMINI_VFX_REFERENCE.md`.\n','## Quy tắc chung\n','- Không đổi thời điểm gây sát thương, bán kính, thời lượng, tốc độ bay của kỹ năng. VFX phải KHỚP mốc hit (xem video DEBUG, vòng vàng).','- Hiệu ứng KHÔNG được che nhân vật chính, vùng cảnh báo của quái hay HUD; ưu tiên đọc rõ nhân vật (thực tế game tách chuông/trận thành 2 lớp trước-sau người). Cấp phủ trước nhân vật nên ≤25% diện tích hộp nhân vật.','- Hạt và hiệu ứng đồng thời có trần (hạt 60, fx 150; điện thoại 60/40-110; bật Giảm hiệu ứng thì ít hơn). Ảnh mới phải nhẹ: ưu tiên webp, cạnh ≤512 px.','- Không dùng `shadowBlur` hoặc `ctx.filter` trong vòng vẽ; quầng sáng phải là ảnh vẽ sẵn hoặc cộng sáng (`lighter`).','- Mỗi hiệu ứng phải đọc được ở 550×278 (màn nhỏ nhất hỗ trợ).','- Tâm/neo: P.y là CHÂN nhân vật. Đạn vẽ ở ngực (P.y−52) nhưng va chạm ở chân. Giữ nguyên điểm neo.','','## Bảng thông số bắt buộc theo hiệu ứng\n']
for e in inv:
    GC.append(f"### {e['name']} (`{e['id']}`)\n\n- Sát thương: {e['damage']['area']} · {e['damage']['timing']} · {e['damage']['amount']}")
    for x in e['must_keep']:GC.append('- '+x)
    GC.append('')
GC.append('## Ngoài phạm vi\n\nKhông thay đổi: animation nhân vật, thông số kỹ năng, hitbox, hồi chiêu, tiêu hao nội lực. Gói này không bao gồm VFX của phái khác, quái, boss, môi trường, Dị Sự.\n')
open(os.path.join(PK,'GAMEPLAY_CONSTRAINTS.md'),'w',encoding='utf-8').write('\n'.join(GC))
# README
vc={k:len(v) for k,v in media.items()}
R=f'''# {ZIP}

**{NAME}** · Bộ tham chiếu VFX HIỆN TẠI để Gemini nâng cấp mỹ thuật theo Art Direction V2 (Huyền Thiết Trấn Ma).

**Trạng thái: REFERENCE READY FOR ART REMASTER.** Không phải VFX APPROVED. VFX cũ chỉ là chuẩn chức năng, chuyển động, gameplay; KHÔNG phải chuẩn mỹ thuật mới.

Nguồn: game Khử Tà Diệt Ma, commit `{COMMIT}`, ngày {datetime.date.today().isoformat()}. Không có thay đổi nào vào game để tạo gói này.

## Nên đọc theo thứ tự
1. `GEMINI_VFX_REFERENCE.md`: mô tả từng hiệu ứng (chức năng, chuyển động, timeline, phần phải giữ, phần được thiết kế lại).
2. `GAMEPLAY_CONSTRAINTS.md`: thông số gameplay không được đổi.
3. `VIDEOS/` + `CONTACT_SHEETS/`: xem hiệu ứng thật.
4. `VFX_INVENTORY.json`: dữ liệu có cấu trúc (kích thước, thời lượng, lớp, hoà trộn, số dòng mã).
5. `ASSETS_ORIGINAL/`: ảnh webp và icon gốc nguyên byte.
6. `SOURCE_REFERENCES/`: trích mã vẽ (chỉ để đối chiếu thông số).
7. `ART_REFERENCES/`: tài liệu mỹ thuật mới đã có (xem README bên trong: Huyền Mặc V3.18 và Đào Mộc Kiếm KHÔNG có trong repo).

## Thống kê
- Hiệu ứng có VFX riêng: {len(INV)} · Nội tại/chỉ số không có VFX riêng: {len(NOV)}
- Asset gốc: {len(assets)} ảnh VFX, {len(icons)} icon
- Video: GAMEPLAY {vc['GAMEPLAY']}, ISOLATED {vc['ISOLATED']}, SLOW_MOTION {vc['SLOW_MOTION']}, DEBUG {vc['DEBUG']} · Contact sheet: {len(sheets)}

## Cách quay video (trung thực)
- Dùng CHÍNH renderer của game (canvas), đồng hồ ảo 60 khung/giây: mỗi khung hình là một khung mô phỏng thật, **không nội suy khung giả**. SLOW_MOTION chạy mô phỏng với bước thời gian 0,25× (hoặc 0,5×) rồi ghi từng khung thật.
- ISOLATED/SLOW/DEBUG: nền xám trung tính có lưới 50/100 px (làm bằng ghi đè hàm vẽ nền trong trang thử, game gốc không đổi), ẩn HUD, quái là cọc tập đứng yên. Màu, kích thước, timing và cách vẽ của hiệu ứng là của game.
- Lớp DEBUG vẽ đè trong trang thử, KHÔNG nằm trong game.
- Nhân vật trong video là nhân vật HIỆN HÀNH (bản cũ), không phải Huyền Mặc; vũ khí mặc định, không phải Đào Mộc Kiếm.
- Chưa kiểm tra trên iPhone/GPU thật. Video render bằng trình duyệt headless (phần mềm).
'''
open(os.path.join(PK,'README.md'),'w',encoding='utf-8').write(R)
# ---- 7. kiểm tra
def ffp(p):
    o=subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=codec_name,r_frame_rate,width,height,nb_frames','-show_entries','format=duration','-of','json',p],capture_output=True,text=True)
    return json.loads(o.stdout) if o.returncode==0 else None
vinfo={}
for sub in ['GAMEPLAY','ISOLATED','SLOW_MOTION','DEBUG']:
    for f in media[sub]:
        p=os.path.join(PK,'VIDEOS',sub,f);j=ffp(p)
        if not j:problems.append('mp4 không phát được: '+p);continue
        s=j['streams'][0];vinfo[sub+'/'+f]=dict(codec=s['codec_name'],fps=s['r_frame_rate'],size=f"{s['width']}x{s['height']}",frames=s.get('nb_frames'),sec=round(float(j['format']['duration']),2))
        if s['r_frame_rate']!='60/1':problems.append('không phải 60 FPS: '+p)
for sub in ['CONTACT_SHEETS']:
    for f in sheets:
        try:Image.open(os.path.join(PK,sub,f)).verify()
        except Exception as e:problems.append('ảnh hỏng: '+f)
for a in assets+icons:
    try:Image.open(os.path.join(PK,a['file'])).verify()
    except Exception as e:problems.append('asset hỏng: '+a['file'])
# file được nhắc tới trong tài liệu phải tồn tại
txt=''.join(open(os.path.join(PK,x),encoding='utf-8').read() for x in ['GEMINI_VFX_REFERENCE.md','GAMEPLAY_CONSTRAINTS.md','README.md'])
for ref in set(re.findall(r'`((?:VIDEOS|CONTACT_SHEETS|ASSETS_ORIGINAL|SOURCE_REFERENCES|ART_REFERENCES)/[A-Za-z0-9_./\-]+)`',txt)):
    if not os.path.exists(os.path.join(PK,ref)) and not ref.endswith('/'):problems.append('tài liệu nhắc file không có: '+ref)
json.dump(dict(problems=problems,videos=vinfo),open(os.path.join(OUT,ZIP+'_kiemtra.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=1)
zp=os.path.join(OUT,ZIP+'.zip')
if os.path.exists(zp):os.remove(zp)
with zipfile.ZipFile(zp,'w',zipfile.ZIP_STORED) as z:
    for r,_,fs in os.walk(PK):
        for f in fs:p=os.path.join(r,f);z.write(p,os.path.join(ZIP,os.path.relpath(p,PK)))
print('ZIP',zp,round(os.path.getsize(zp)/1e6,1),'MB; vấn đề:',problems)
