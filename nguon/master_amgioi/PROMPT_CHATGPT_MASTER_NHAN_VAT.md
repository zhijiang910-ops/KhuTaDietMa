# Prompt gửi ChatGPT: MASTER nhân vật chính (nam + nữ) cho Khử Tà Diệt Ma

**Cách dùng:** mở cuộc trò chuyện ChatGPT mới, ĐÍNH KÈM ảnh mẫu `hero_nam_ns.png` (hoặc `hero_nu_ns.png`) trong `nguon/master_nhan_vat/` để nó thấy phong cách và cỡ. Dán nguyên văn phần dưới. Làm MỖI LẦN MỘT GIỚI, duyệt rồi mới làm giới kia. Bước đầu chỉ cần MỘT ảnh đứng, chưa cần animation.

---

## PROMPT (dán từ đây)

Bạn là họa sĩ pixel art cho game hành động chibi "Khử Tà Diệt Ma" (đề tài âm phủ, khử tà, võ hiệp cổ trang). Tôi cần **nhân vật chính (NAM)** mới, đứng làm "master" để sau này làm trang phục và animation. Ảnh đính kèm là master cũ: chỉ lấy **phong cách và tỉ lệ**, không chép lại nhân vật đó.

### 1. Phong cách bắt buộc
- Pixel art thật, **nhìn nghiêng sang phải**, nền trong suốt.
- **Chibi**: đầu to, thân ngắn, tay chân gọn, dễ đọc ở cỡ nhỏ.
- **Viền ngoài đen mảnh 1 px**, bên trong không viền dày.
- Màu **dịu, hơi xỉn, tối**, mỗi chất liệu **4–5 tông** từ tối đến sáng. Không chói, không neon, không gradient mượt, không khử răng cưa, không bóng đổ, không quầng sáng.
- Tổng số màu khoảng **50–80**.
- Cổ trang võ hiệp: áo dài tay rộng, đai lưng, tóc buộc. **Không** đồ hiện đại, không võ sĩ karate.
- Bộ đồ **cơ bản, trung tính** (vải xanh xám hoặc nâu), vì sau này sẽ có áo riêng cho từng cấp và từng phái.
- **KHÔNG cầm vũ khí, KHÔNG bàn tay nắm đồ** (tôi gắn vũ khí bằng code). Hai tay buông tự nhiên, bàn tay mở hờ.
- Không chữ, không khung, không nền.

### 2. Kích thước và vị trí (quan trọng, game ghép bằng code)
- Canvas **128×128 px**, PNG RGBA nền trong suốt.
- Nhân vật cao **104 px** (từ đỉnh đầu tới đế giày), **đỉnh đầu ở y=14, đế giày ở y=118**.
- **Cổ ở y≈48, hông ở y≈94.** Trục thân thẳng đứng ở **x≈66**.
- Hai chân đứng khép, đế giày chạm cùng một đường y=118.
- Tư thế đứng yên (idle), nhìn sang phải, trọng tâm thẳng.
- Vì game tách rời **đầu / thân / chân sau / chân trước** rồi chỉ dịch từng phần vài pixel, hãy vẽ sao cho **bốn phần này không đè lên nhau lẫn lộn**: tóc và dải buộc nằm trong vùng đầu, vạt áo không buông qua phần chân quá dài, chân sau và chân trước thấy rõ riêng.

### 3. Cách làm để pixel THẬT (chỗ hay hỏng nhất)
Mô hình hay cho "pixel giả" (lưới không đều hoặc ảnh nhỏ phóng đôi). Không được. Làm như sau:
1. Tạo ảnh nguồn lớn (~1024 px), pixel rõ khối, mảng màu phẳng, viền đen gọn.
2. Dùng Python chuyển về pixel thật bằng đoạn mã sau (chỉnh `SRC`, `OUT`):
```python
from PIL import Image
import numpy as np
SRC='nguon.png'; OUT='master_nam_128.png'
im=Image.open(SRC).convert('RGBA')
a=np.array(im); bg=a[0,0,:3].astype(int)
if a[0,0,3]>0:
    d=np.abs(a[...,:3].astype(int)-bg).sum(2); a[...,3]=np.where(d<40,0,255)
im=Image.fromarray(a.astype(np.uint8)); im=im.crop(im.getbbox())
H=104; W=round(im.width*H/im.height)
im=im.resize((W,H),Image.BOX)
al=np.array(im)[...,3]>128
rgb=Image.fromarray(np.array(im)[...,:3]).quantize(colors=64,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE).convert('RGB')
out=np.dstack([np.array(rgb),(al*255).astype(np.uint8)])
img=Image.fromarray(out,'RGBA')
canvas=Image.new('RGBA',(128,128),(0,0,0,0))
canvas.paste(img,(66-W//2,14),img)   # đỉnh đầu y=14, đế giày y=118
canvas.save(OUT)
print(canvas.size, canvas.getbbox(), len(set(map(tuple,np.array(canvas).reshape(-1,4)))))
```
3. Gửi lại tôi: ảnh 128×128 và dòng in ra (bbox phải có đáy = 118, cao 104).

### 4. Tự kiểm trước khi gửi
- [ ] Nghiêng sang phải, cao đúng 104 px, đế giày ở y=118.
- [ ] Viền đen 1 px, 50–80 màu, không gradient.
- [ ] Không vũ khí, không nắm tay.
- [ ] Đầu, thân, chân sau, chân trước tách rõ.
- [ ] Phong cách giống ảnh mẫu (chibi, màu dịu), nhưng là nhân vật mới.

Khi tôi duyệt NAM thì làm NỮ cùng phong cách, cùng kích thước và cùng toạ độ (đỉnh đầu y=14, đế y=118, cổ y≈48, hông y≈94, trục x≈66), tóc dài hơn, vẫn cổ trang.
