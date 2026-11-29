const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>n==null?'Chưa có giá':n.toLocaleString('vi-VN')+' ₫';
const strip=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase();
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
const GENRES=['Lãng mạn','Tiểu thuyết','Kinh dị','Hài kịch'];
const RANGES=[[0,1e5,'Dưới 100.000 ₫'],[1e5,15e4,'100.000 – 149.999 ₫'],[15e4,Infinity,'Từ 150.000 ₫']];
const byId=id=>BOOKS.find(b=>b.id==id);
const view=$('#view');
let cart=store.get('cart',[]);
const saveCart=()=>{store.set('cart',cart);$('#badge').textContent=cart.reduce((s,i)=>s+i.qty,0)};
function requireLogin(){
  if(user())return true;
  modal('Chưa đăng nhập','<p>Vui lòng đăng nhập để tiếp tục.</p>',[['Đồng ý',()=>nav('/login')]]);
  return false;
}
const user=()=>store.get('users',[]).find(u=>u.email==store.get('session',null));

/* ---------- tiện ích giao diện ---------- */
function modal(title,body,buttons=[['Đồng ý']]){
  const m=document.createElement('div');m.className='mask';
  m.innerHTML=`<div class="dlg"><h3>${title}</h3>${body}</div>`;
  const d=$('.dlg',m);
  buttons.forEach(([t,fn,cls])=>{const b=document.createElement('button');b.className='btn '+(cls||'');b.textContent=t;
    b.onclick=()=>{m.remove();fn&&fn()};d.append(b)});
  m.onclick=e=>{if(e.target==m)m.remove()};document.body.append(m);return m;
}
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),1400)}
const nav=p=>location.hash=p;
function coverHtml(b){
  const ph=`<div class="ph"><b>[Ô ẢNH BÌA]</b><b>${esc(b.title)}</b><span>Tác giả: ${esc(b.author)}</span><span>Thể loại: ${esc(b.genre)}</span><span>NXB: ${esc(b.publisher)}</span><span>Giá: ${money(b.price)}</span><span>Đặt ảnh tại: ${esc(b.image||'images/'+String(b.id).padStart(2,'0')+'.png')}</span></div>`;
  return `<div class="cover">${b.image?`<img src="${esc(b.image)}" alt="${esc(b.title)}" loading="lazy" onerror="this.parentNode.innerHTML=PH(${b.id})">`:ph}</div>`;
}
window.PH=id=>{const b=byId(id);return coverHtml({...b,image:''}).replace(/^<div class="cover">|<\/div>$/g,'')};
const cardHtml=b=>`<div class="card" data-id="${b.id}">${coverHtml(b)}<h3>${esc(b.title)}</h3><div class="au">${esc(b.author)}</div><div class="bt"><span class="price">${money(b.price)}</span><button class="add" data-add="${b.id}">+ Giỏ</button></div></div>`;
function addCart(id,n=1){const i=cart.find(c=>c.id==id);i?i.qty+=n:cart.push({id:+id,qty:n,on:true});saveCart();toast('Đã thêm vào giỏ hàng')}
view.addEventListener('click',e=>{
  const a=e.target.closest('[data-add]');if(a){e.stopPropagation();return addCart(a.dataset.add)}
  const c=e.target.closest('.card');if(c)nav('/product/'+c.dataset.id);
  const s=e.target.closest('[data-slide]');if(s){const r=$('.row',s.parentNode);r.scrollBy({left:s.dataset.slide*r.clientWidth*.8,behavior:'smooth'})}
});

/* ---------- trang chủ ---------- */
function home(){
  view.innerHTML=`<div class="hero"><h1>Chào mừng đến Bookkeeper</h1><p>Hơn 50 đầu sách thuộc các thể loại lãng mạn, tiểu thuyết, kinh dị và hài kịch đang chờ bạn.</p><a class="btn" href="#/products">Xem sản phẩm</a></div>`+
  GENRES.map(g=>`<section class="sec"><div class="sec-h"><h2>${g}</h2><a class="btn line" href="#/products?genre=${encodeURIComponent(g)}">Xem tất cả</a></div>
  <div class="slider"><button class="arr l" data-slide="-1">‹</button><div class="row">${BOOKS.filter(b=>b.genre==g).map(cardHtml).join('')}</div><button class="arr r" data-slide="1">›</button></div></section>`).join('');
}

/* ---------- trang sản phẩm ---------- */
function products(p){
  const gs=(p.get('genre')||'').split(',').filter(Boolean),pr=(p.get('price')||'').split(',').filter(Boolean).map(Number),q=p.get('q')||'';
  const list=BOOKS.filter(b=>(!gs.length||gs.includes(b.genre))&&(!pr.length||b.price!=null&&pr.some(i=>b.price>=RANGES[i][0]&&b.price<RANGES[i][1]))&&(!q||strip([b.title,b.author,b.publisher,b.genre].join(' ')).includes(strip(q))));
  const per=12,pages=Math.max(1,Math.ceil(list.length/per)),pg=Math.min(Math.max(+p.get('page')||1,1),pages);
  const url=(o={})=>{const x=new URLSearchParams();const v={genre:gs.join(','),price:pr.join(','),q,page:pg,...o};for(const k in v)if(v[k])x.set(k,v[k]);return '#/products?'+x};
  const nums=Array.from({length:pages},(_,i)=>`<a href="${url({page:i+1})}" class="${i+1==pg?'on':''}">${i+1}</a>`).join('');
  view.innerHTML=`<h1>Sản phẩm${q?` – kết quả cho "${esc(q)}"`:''}</h1><div class="layout"><aside class="filter"><h3>Bộ lọc</h3>
  <h4>Thể loại</h4>${GENRES.map(g=>`<label><input type="checkbox" name="g" value="${g}" ${gs.includes(g)?'checked':''}>${g}</label>`).join('')}
  <h4>Mức giá</h4>${RANGES.map((r,i)=>`<label><input type="checkbox" name="p" value="${i}" ${pr.includes(i)?'checked':''}>${r[2]}</label>`).join('')}</aside>
  <div>${list.length?`<div class="grid">${list.slice((pg-1)*per,pg*per).map(cardHtml).join('')}</div>
  <div class="pager"><a href="${url({page:pg-1})}" class="${pg==1?'dis':''}">‹</a>${nums}<a href="${url({page:pg+1})}" class="${pg==pages?'dis':''}">›</a></div>`:'<div class="empty">Không tìm thấy sản phẩm phù hợp.</div>'}</div></div>`;
  $$('.filter input').forEach(i=>i.onchange=()=>nav(url({genre:$$('[name=g]:checked').map(x=>x.value).join(','),price:$$('[name=p]:checked').map(x=>x.value).join(','),page:1}).slice(1)));
}

/* ---------- chi tiết ---------- */
function detail(id){
  const b=byId(id);if(!b)return home();
  view.innerHTML=`<div class="detail">${coverHtml(b)}<div><h1>${esc(b.title)}</h1><div class="meta">Tác giả: ${esc(b.author)}<br>Thể loại: ${esc(b.genre)}<br>Nhà xuất bản: ${esc(b.publisher)}</div>
  <div class="price">${money(b.price)}</div><h3>Mô tả sản phẩm</h3><p>${esc(b.desc)}</p><button class="btn" id="ad">Thêm vào giỏ hàng</button> <a class="btn line" href="#/products">← Quay lại</a></div></div>`;
  $('#ad').onclick=()=>addCart(b.id);
}

/* ---------- giỏ hàng ---------- */
function cartPage(){
  if(!cart.length){view.innerHTML='<h1>Giỏ hàng</h1><div class="empty">Giỏ hàng trống. <a class="btn" href="#/products">Mua sắm ngay</a></div>';return}
  const all=cart.every(i=>i.on),total=cart.filter(i=>i.on).reduce((s,i)=>s+i.qty*(byId(i.id).price||0),0);
  view.innerHTML=`<h1>Giỏ hàng</h1>`+cart.map(i=>{const b=byId(i.id);return `<div class="ci"><input type="checkbox" data-t="${i.id}" ${i.on?'checked':''}>${coverHtml(b)}<div class="nm">${esc(b.title)}<div class="au" style="color:var(--mute);font-size:13px">${money(b.price)}</div></div>
  <div class="qty"><button data-m="${i.id}">−</button><span>${i.qty}</span><button data-p="${i.id}">+</button></div><div class="pr price">${money(b.price==null?null:i.qty*b.price)}</div><button class="rm" data-r="${i.id}" title="Xóa">✕</button></div>`}).join('')+
  `<div class="bar"><label class="sel"><input type="checkbox" id="all" ${all?'checked':''}>Chọn tất cả</label><div>Tổng tiền: <span class="price" style="font-size:22px">${money(total)}</span></div><button class="btn" id="buy" style="margin:0">Chốt đơn</button></div>`;
  const y=scrollY,f=fn=>()=>{fn();saveCart();cartPage();scrollTo(0,y)};
  $$('[data-t]').forEach(e=>e.onchange=f(()=>cart.find(i=>i.id==e.dataset.t).on=e.checked));
  $$('[data-m]').forEach(e=>e.onclick=f(()=>{const i=cart.find(i=>i.id==e.dataset.m);if(i.qty>1)i.qty--}));
  $$('[data-p]').forEach(e=>e.onclick=f(()=>cart.find(i=>i.id==e.dataset.p).qty++));
  $$('[data-r]').forEach(e=>e.onclick=f(()=>cart=cart.filter(i=>i.id!=e.dataset.r)));
  $('#all').onchange=f(()=>cart.forEach(i=>i.on=$('#all').checked));
  $('#buy').onclick=()=>{
    if(!requireLogin())return;
    if(!cart.some(i=>i.on))return modal('Chưa chọn sản phẩm','<p>Hãy tick vào ô tròn của sản phẩm muốn đặt.</p>');
    cart=cart.filter(i=>!i.on);saveCart();cartPage();
    modal('Đặt hàng thành công','<p>Cảm ơn bạn đã mua sắm tại Bookkeeper!</p>',[['Đồng ý']]);
  };
}

/* ---------- tài khoản ---------- */
$('#acc').onclick=()=>{
  const u=user();
  modal('Tài khoản','',[['Tài khoản',()=>u?nav('/profile'):modal('Chưa đăng nhập','<p>Vui lòng đăng nhập để xem tài khoản.</p>',[['Đồng ý',()=>nav('/login')]])],['Đăng ký',()=>nav('/register')],['Đăng nhập',()=>nav('/login')],...(u?[['Đăng xuất',()=>{store.set('session',null);nav('/');toast('Đã đăng xuất')},'line']]:[])]);
};
function loginPage(){
  view.innerHTML=`<div class="box"><h1>Đăng nhập</h1><form id="f"><label class="f">Tài khoản (email hoặc số điện thoại)</label><input type="text" id="a"><label class="f">Mật khẩu</label><input type="password" id="pw"><button class="btn">Đăng nhập</button></form><p class="alt">Chưa có tài khoản? <a href="#/register">Đăng ký</a></p></div>`;
  $('#f').onsubmit=e=>{e.preventDefault();const a=$('#a').value.trim(),pw=$('#pw').value;
    const u=store.get('users',[]).find(u=>(u.email.toLowerCase()==a.toLowerCase()||u.phone==a)&&u.password==pw);
    if(!u)return modal('Lỗi','<p>Tài khoản không tồn tại hoặc sai mật khẩu.</p>');
    store.set('session',u.email);modal('Thành công','<p>Xin chào, '+esc(u.name)+'!</p>',[['Đồng ý',()=>nav('/profile')]]);};
}
const FIELDS=(u={},edit)=>`<label class="f">Họ và tên</label><input type="text" id="name" value="${esc(u.name)}"><label class="f">Giới tính</label><div class="gen"><label><input type="radio" name="gender" value="Nam" ${u.gender=='Nam'?'checked':''}>Nam</label><label><input type="radio" name="gender" value="Nữ" ${u.gender=='Nữ'?'checked':''}>Nữ</label></div>
<label class="f">Email</label><input type="email" id="email" value="${esc(u.email)}"><label class="f">Địa chỉ</label><input type="text" id="addr" value="${esc(u.address)}"><label class="f">Số điện thoại</label><input type="tel" id="phone" value="${esc(u.phone)}">
<label class="f">Mật khẩu${edit?' (để trống nếu không đổi)':''}</label><input type="password" id="pw"><label class="f">Xác nhận mật khẩu</label><input type="password" id="pw2">`;
function readForm(old){
  const d={name:$('#name').value.trim(),gender:($('[name=gender]:checked')||{}).value,email:$('#email').value.trim(),address:$('#addr').value.trim(),phone:$('#phone').value.trim()},pw=$('#pw').value,pw2=$('#pw2').value,er=[],users=store.get('users',[]);
  if(!d.name)er.push('Thiếu họ và tên');if(!d.gender)er.push('Chưa chọn giới tính');
  if(!d.email)er.push('Thiếu email');else if(!/^\S+@\S+\.\S+$/.test(d.email))er.push('Email không hợp lệ');
  else if(users.some(u=>u.email.toLowerCase()==d.email.toLowerCase()&&u.email!=(old&&old.email)))er.push('Email đã được đăng ký');
  if(!d.address)er.push('Thiếu địa chỉ');
  if(!d.phone)er.push('Thiếu số điện thoại');else if(!/^0\d{9,10}$/.test(d.phone))er.push('Số điện thoại không hợp lệ (10–11 số, bắt đầu bằng 0)');
  if(!old||pw||pw2){if(!pw)er.push('Thiếu mật khẩu');else if(pw.length<6)er.push('Mật khẩu tối thiểu 6 ký tự');else if(pw!=pw2)er.push('Lỗi mật khẩu: mật khẩu và xác nhận mật khẩu không trùng khớp')}
  d.password=pw||(old&&old.password);
  if(er.length){modal('Lỗi','<ul>'+er.map(x=>`<li>${x}</li>`).join('')+'</ul>');return null}
  return d;
}
function registerPage(){
  view.innerHTML=`<div class="box"><h1>Đăng ký</h1><form id="f">${FIELDS()}<button class="btn">Đăng ký</button></form><p class="alt">Đã có tài khoản? <a href="#/login">Đăng nhập</a></p></div>`;
  $('#f').onsubmit=e=>{e.preventDefault();const d=readForm();if(!d)return;store.set('users',[...store.get('users',[]),d]);modal('Đăng ký thành công','<p>Bạn có thể đăng nhập bằng email hoặc số điện thoại.</p>',[['Đồng ý',()=>nav('/login')]])};
}
const needLogin=()=>{if(user())return false;view.innerHTML='';modal('Chưa đăng nhập','<p>Vui lòng đăng nhập.</p>',[['Đồng ý',()=>nav('/login')]]);return true};
function profilePage(){
  const u=user();if(!u)return needLogin();
  view.innerHTML=`<div class="box"><h1>Thông tin người dùng</h1>${[['Họ và tên',u.name],['Giới tính',u.gender],['Email',u.email],['Địa chỉ',u.address],['Số điện thoại',u.phone]].map(r=>`<div class="info"><span>${r[0]}</span><span>${esc(r[1])}</span></div>`).join('')}<div class="right"><a class="btn" href="#/edit">Chỉnh sửa thông tin</a></div></div>`;
}
function editPage(){
  const u=user();if(!u)return needLogin();
  view.innerHTML=`<div class="box"><h1>Chỉnh sửa thông tin</h1><form id="f">${FIELDS(u,true)}<button class="btn">Lưu thay đổi</button></form></div>`;
  $('#f').onsubmit=e=>{e.preventDefault();const d=readForm(u);if(!d)return;
    store.set('users',store.get('users',[]).map(x=>x.email==u.email?d:x));store.set('session',d.email);
    modal('Thành công','<p>Đã cập nhật thông tin.</p>',[['Đồng ý',()=>nav('/profile')]])};
}

/* ---------- góp ý & giới thiệu ---------- */
function feedbackPage(){
  view.innerHTML=`<div class="box"><h1>Góp ý</h1><form id="f"><textarea id="fb" placeholder="Nhập góp ý của bạn..."></textarea><button class="btn send">Gửi</button></form></div>`;
  $('#f').onsubmit=e=>{e.preventDefault();if(!requireLogin())return;const t=$('#fb').value.trim();
    if(!t)return modal('Lỗi','<p>Vui lòng nhập nội dung góp ý.</p>');
    store.set('feedbacks',[...store.get('feedbacks',[]),{text:t,time:new Date().toISOString()}]);$('#fb').value='';
    modal('Gửi thành công','',[['Thoát']])};
}
const aboutPage=()=>view.innerHTML=`<div class="box" style="max-width:760px"><h1>Về chúng tôi</h1><div style="line-height:1.8">
<p style="margin-bottom:12px">Bookkeeper là hiệu sách dành cho những người yêu đọc, nơi mỗi cuốn sách đều được chọn lọc cẩn thận để mang lại giá trị và cảm xúc cho độc giả. Cái tên Bookkeeper, nghĩa là "người giữ sách", thể hiện mong muốn của chúng tôi: gìn giữ những câu chuyện hay và trao chúng đến đúng người cần.</p>
<p style="margin-bottom:12px">Hiện cửa hàng có hơn 50 đầu sách thuộc bốn thể loại: lãng mạn, tiểu thuyết, kinh dị và hài kịch. Bạn sẽ gặp những tác phẩm quen thuộc của Nguyễn Nhật Ánh, các kiệt tác văn học thế giới như Jane Eyre hay Những Người Khốn Khổ, những trang sách rùng rợn của Stephen King và Agatha Christie, cùng những câu chuyện hài hước giúp thư giãn sau một ngày dài.</p>
<p style="margin-bottom:12px">Chúng tôi luôn cố gắng mang đến thông tin sách rõ ràng, giá bán hợp lý và quy trình đặt hàng đơn giản. Bạn có thể tìm sách theo tên hoặc tác giả, lọc theo thể loại và mức giá, rồi thêm vào giỏ hàng chỉ với vài thao tác.</p>
<p>Chúng tôi tin rằng đọc sách là cách đơn giản nhất để sống nhiều cuộc đời trong một đời người. Cảm ơn bạn đã ghé thăm và đồng hành cùng Bookkeeper.</p></div>
<h2 style="margin:26px 0 8px">Liên hệ</h2><div class="info"><span>Địa chỉ</span><span>280 An Dương Vương, phường Chợ Quán</span></div>
<div class="info"><span>Email</span><span><a href="mailto:nguyenquangvinh.hs42@gmail.com" style="color:var(--gold2)">nguyenquangvinh.hs42@gmail.com</a></span></div>
<div class="info"><span>Số điện thoại</span><span><a href="tel:0867600430" style="color:var(--gold2)">0867 600 430</a></span></div></div>`;

/* ---------- điều hướng ---------- */
function render(){
  const [path,qs]=(location.hash.slice(1)||'/').split('?'),p=new URLSearchParams(qs||''),m=path.match(/^\/product\/(\d+)$/);
  scrollTo(0,0);
  m?detail(+m[1]):({'/':home,'/products':()=>products(p),'/cart':cartPage,'/login':loginPage,'/register':registerPage,'/profile':profilePage,'/edit':editPage,'/feedback':feedbackPage,'/about':aboutPage}[path]||home)();
  const g=p.get('genre');
  $$('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.k==(path=='/products'?(g&&!g.includes(',')?g:(g?'':'products')):path.slice(1))));
  $('#q').value=p.get('q')||'';
}
$('#sf').onsubmit=e=>{e.preventDefault();const v=$('#q').value.trim();nav(v?'/products?q='+encodeURIComponent(v):'/products')};
addEventListener('hashchange',render);saveCart();render();
