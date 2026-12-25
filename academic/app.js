const p = window.profile;
const read = key => { try { return localStorage.getItem(key) } catch {} };
function save(key, value) { try { localStorage.setItem(key, value) } catch {} }
let zh = read('rw-language') === 'zh';
const tr = text => Array.isArray(text) ? (text[+zh] || text[0]) : text;
const el = (tag, parent, text, cls) => {
  const n = document.createElement(tag);
  if (text) n.textContent = tr(text);
  if (cls) n.className = cls;
  parent.append(n);
  return n;
};
function links(box, list) {
  for (const [name, url] of list) {
    const a = el('a', box, name);
    a.href = url;
    el('span', a, ' ↗');
  }
}
const theme = document.querySelector('#theme');
function apply(dark) {
  document.documentElement.classList.toggle('dark', dark);
  theme.setAttribute('aria-pressed', String(dark));
}
const pref = read('rw-olive');
apply(pref ? pref === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches);
theme.onclick = () => {
  const night = !document.documentElement.classList.contains('dark');
  apply(night);
  save('rw-olive', night ? 'dark' : 'light');
};
const lang = document.querySelector('#language');
const items = [
  ['about','About','简介','Biography','个人简介'],
  ['news','News','动态','Latest news','近期动态'],
  ['research','Research','研究','Research interests','研究兴趣'],
  ['publications','Papers','论文','Publications','学术论文'],
  ['projects','Projects','项目','Selected projects','科研项目'],
  ['education','Education','教育','Academic background','教育经历'],
  ['experience','Experience','经历','Research experience','科研经历'],
  ['awards','Awards','荣誉','Honors and awards','获奖记录'],
  ['blog','Blog','博客','Writing','博客归档'],
];
function render(){
  document.documentElement.lang = zh ? 'zh-CN' : 'en';
  document.title = p.name + tr([' · Academic Homepage',' · 学术主页']);
  lang.textContent = zh ? 'EN' : '中文';
  theme.title = tr(['Dark mode','深色模式']);
  theme.setAttribute('aria-label',theme.title);
  const brand = document.querySelector('#brand');
  brand.textContent = p.name;
  el('small',brand,['Academic Homepage','学术主页']);
  const nav = document.querySelector('.menu'), main = document.querySelector('main');
  nav.replaceChildren(); main.replaceChildren();
  const side = el('aside',main);
  const scene = () => document.querySelector('#scene').content.cloneNode(true);
  if (p.portrait) {
    const img = el('img',side);
    img.alt = p.name;
    img.onerror = () => img.replaceWith(scene());
    img.src = p.portrait;
  } else side.append(scene());
  const person = el('div',side);
  el('h1',person,p.name);
  el('p',person,p.role);
  el('p',person,p.university);
  links(el('div',side,'','links'),p.links);
  const content = el('div',main);
  for(const [id,en,cn,title,titleZh] of items){
    if(id !== 'about' && !p[id]?.length) continue;
    el('a',nav,[en,cn]).href = '#'+id;
    const section = el('section',content);
    section.id = id;
    const head = el('div',section,'','head');
    el('small',head,zh?en.toUpperCase():en);
    el('h2',head,[title,titleZh]);
    if(id === 'about'){
      const lead = el('p',section,'','lead');
      const parts = tr(p.intro).split(tr(p.university));
      lead.append(parts.shift());
      for(const part of parts){el('em',lead,p.university);lead.append(part)}
      el('p',section,p.focus,'note');
    }else if(id === 'blog'){
      links(el('div',section,'','row'),p.blog);
    }else p[id].forEach((item,i)=>{
      let line;
      if(id === 'research'){
        line=el('article',section);
        line.append(document.querySelector('#diagram'+i%3).content.cloneNode(true));
      }else{
        line=el('div',section,'','school');
        el('time',line,item.date);
      }
      const desc=el('div',line);
      if(item.title) el('h3',desc,item.title);
      if(item.text) el('p',desc,item.text);
      if(item.links?.length) links(el('div',desc,'','row'),item.links);
    });
  }
  const foot=el('footer',content,p.name+' · '+tr(p.location));
  el('a',foot,['Back to top ↑','回到顶部 ↑']).href='#top';
}
lang.onclick=()=>{ zh=!zh; save('rw-language',zh?'zh':'en');render() };
render();
