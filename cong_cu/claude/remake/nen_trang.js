// node nen_trang.js <index.html vào> <ra>: bỏ chú thích và khoảng trắng trong <style>, <script> (KHÔNG đổi tên biến, không đổi cú pháp) để trang mở nhanh.
// Cần esbuild (npm i esbuild), chỉ chạy lúc đóng gói; bản nguồn giữ nguyên chú thích.
const fs=require('fs'),es=require('esbuild');const [,,V,R]=process.argv;let s=fs.readFileSync(V,'utf8');const n0=Buffer.byteLength(s);
const nen=(t,l)=>es.transformSync(t,{loader:l,minifyWhitespace:true,charset:'utf8',legalComments:'none',target:'esnext',logLevel:'silent'}).code.trim();
// script trước: trong chuỗi JS có thể có chữ <style>
s=s.replace(/(<script(?![^>]*\bsrc=)[^>]*>)([\s\S]*?)(<\/script>)/g,(m,a,b,c)=>b.trim()?a+nen(b,'js')+c:m);
const KE=[];s=s.replace(/<script[\s\S]*?<\/script>/g,m=>'\u0001'+(KE.push(m)-1)+'\u0001');
s=s.replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/g,(m,a,b,c)=>a+nen(b,'css')+c).replace(/<!--[\s\S]*?-->/g,'');
s=s.replace(/\u0001(\d+)\u0001/g,(m,i)=>KE[i]);
fs.writeFileSync(R,s);const z=require('zlib');console.log('trang',n0,'→',Buffer.byteLength(s),'gzip',z.gzipSync(s).length)
