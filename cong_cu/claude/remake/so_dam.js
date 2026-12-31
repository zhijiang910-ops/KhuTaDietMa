/* Số sát thương chung mọi phái: node so_dam.js */
require('../../../game/view/so_dam.js');const S=globalThis.KT.soDam;let ok=0,n=0;const T=(a,b)=>{n++;if(b)ok++;console.log(b?'ĐẠT ':'HỎNG',a)};
const G={t:1,nums:[]},step=d=>{G.t+=d;for(const q of G.nums)q.t+=d;G.nums=G.nums.filter(q=>q.t<0.85)};
let e={},c;for(let i=0;i<6;i++){S.them(G,e,10.4,{x:0,y:0});step(0.1)}T('6 cú liền nhau ra 1 số, tổng đúng 62',G.nums.length===1&&G.nums[0].v===62);
S.them(G,e,5,{dot:1,x:0,y:0});T('cháy là số riêng, nhỏ hơn',G.nums.length===2&&S.co(G.nums[1])<S.co(G.nums[0]));
step(0.5);S.them(G,e,7,{x:0,y:0});T('ngừng rồi đánh tiếp thì ra số mới',G.nums.filter(q=>!q.dot).length===2);
G.nums=[];for(let i=0;i<8;i++)S.them(G,{},200,{crit:1,manh:1,x:i*100,y:0});T('8 con bạo kích mạnh cùng lúc: 1 chữ BẠO KÍCH',G.nums.filter(q=>q.chu!=null).length===1);
step(0.6);c=S.them(G,{},20,{crit:1,x:0,y:0});T('bạo kích nhỏ: không có chữ',c.chu==null);c=S.them(G,{},200,{crit:1,manh:1,x:0,y:0});T('sau 0,5 giây cú mạnh lại có chữ',c.chu!=null);
G.nums=[];for(let i=0;i<10;i++)S.them(G,{},9,{x:10+i*0.3,y:0});const b=S.them(G,{boss:1},9,{x:12,y:2});c=S.xep(G.nums,1);T('10 con chồng một chỗ: chỉ vẽ 1 số, là của Trùm',c.length===1&&c[0]===b);
for(let i=0;i<90;i++)S.them(G,{},3,{x:i*50,y:0});T('trần 40 số, số của Trùm không bị đẩy ra',G.nums.length<=40&&G.nums.includes(b));
const G2={t:0,nums:[]};c=S.them(G2,{},0.2,{x:0,y:0});T('dưới 0,5 không hiện số 0',c===null);console.log(ok+'/'+n+' đạt');process.exit(ok===n?0:1);
