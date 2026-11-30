// CMS-owned Markdown v1 renderer; bounded subset, not a full CommonMark parser.
// Never executes HTML, embedded resources, code or formulas. Source is retained.
import {createElement as h} from 'react'
export const RENDERER_VERSION='markdown_v1-renderer-1'
export const MAX_MARKDOWN=250000
export function markdownFromBody(body){
 return body&&typeof body==='object'&&!Array.isArray(body)&&body.format==='markdown_v1'&&typeof body.markdown==='string'?body.markdown:''
}
export function safeEditorialHref(value){
 if(typeof value!=='string'||!value||value.length>4096||/[\s\\\u0000-\u001f\u007f]/.test(value))return null
 if(/^\/(?:[A-Za-z0-9]|$)/.test(value)){
  const path=value.split(/[?#]/,1)[0]
  return /%|\/\/|(?:^|\/)\.{1,2}(?:\/|$)/.test(path)?null:value
 }
 if(!/^https:\/\//i.test(value))return null
 try{const u=new URL(value);return u.protocol==='https:'&&u.hostname&&!u.username&&!u.password?u.href:null}catch{return null}
}
function readLink(s,start){
 let labelEnd=start+1
 while(labelEnd<s.length&&s[labelEnd]!==']'&&s[labelEnd]!=='['&&s[labelEnd]!=='\n')labelEnd++
 if(s[labelEnd]!==']'||s[labelEnd+1]!=='(')return null
 let depth=1,i=labelEnd+2
 for(;i<s.length;i++){
  if(s[i]==='\\'){i++;continue}
  if(s[i]==='(')depth++
  if(s[i]===')'&&--depth===0)break
 }
 if(depth!==0)return null
 return {label:s.slice(start+1,labelEnd),href:s.slice(labelEnd+2,i),end:i+1}
}
export function parseInline(s){
 const out=[];let buf=''
 const flush=()=>{if(buf){out.push({type:'text',text:buf});buf=''}}
 for(let i=0;i<s.length;){
  if(s[i]==='\\'&&i+1<s.length&&/[\\|*_{}\[\]()#\x60]/.test(s[i+1])){buf+=s[i+1];i+=2;continue}
  if(s[i]==='\x60'){let n=1;while(s[i+n]==='\x60')n++;let close=s.indexOf('\x60'.repeat(n),i+n);if(close>=0){flush();out.push({type:'code',text:s.slice(i+n,close)});i=close+n;continue}buf+=s.slice(i,i+n);i+=n;continue}
  if(s[i]==='['&&(i===0||s[i-1]!=='!')){
   const link=readLink(s,i)
   if(link){flush();out.push({type:'link',text:link.label,href:safeEditorialHref(link.href)});i=link.end;continue}
  }
  if(s[i]==='*'){
   const marker=s[i+1]==='*'?'**':'*',end=s.indexOf(marker,i+marker.length)
   if(end>i+marker.length){flush();out.push({type:marker==='**'?'strong':'em',text:s.slice(i+marker.length,end)});i=end+marker.length;continue}
  }
  buf+=s[i++]
 }
 flush();return out
}
function cells(line){
 const t=line.trim()
 if(!t.startsWith('|')||!t.endsWith('|')||t.length<2)return null
 const out=[];let cell=''
 for(let i=1;i<t.length-1;i++){
  if(t[i]==='\\'&&t[i+1]==='|'){cell+='\\|';i++;continue}
  if(t[i]==='|'){out.push(cell.trim());cell=''}else cell+=t[i]
 }
 out.push(cell.trim());return out
}
function alignment(line){
 const cs=cells(line)
 return cs&&cs.every(c=>/^:?-{3,}:?$/.test(c))?cs.map(c=>c.startsWith(':')&&c.endsWith(':')?'center':c.endsWith(':')?'right':'left'):null
}
const heading=s=>s.match(/^ {0,3}(#{1,6})[ \t]+(.+)$/)
const fence=s=>s.match(/^ {0,3}(\x60{3,}|~{3,})[ \t]*([A-Za-z0-9_+-]*)[ \t]*$/)
const indented=s=>/^(?: {4}|\t)/.test(s)
const quote=s=>/^ {0,3}> ?/.test(s)
const bullet=s=>/^ {0,3}[-*+]\s+/.test(s)
const ordered=s=>s.match(/^ {0,3}(\d{1,9})[.)]\s+(.+)$/)
const rule=s=>/^ {0,3}(?:-{3,}|\*{3,}|_{3,})\s*$/.test(s)
export function parseEditorialMarkdown(markdown){
 if(typeof markdown!=='string'||markdown.length>MAX_MARKDOWN)throw Error('Unsupported editorial Markdown size or type')
 const lines=markdown.replace(/\r\n?/g,'\n').split('\n'),blocks=[]
 const tableAt=i=>{const header=cells(lines[i]??''),align=alignment(lines[i+1]??'');return header&&align&&header.length===align.length?{header,align}:null}
 const special=i=>heading(lines[i])||fence(lines[i])||indented(lines[i])||quote(lines[i])||bullet(lines[i])||ordered(lines[i])||rule(lines[i])||tableAt(i)
 let i=0
 while(i<lines.length){
  const first=i,line=lines[i]
  if(!line.trim()){i++;continue}
  const f=fence(line)
  if(f){
   const code=[];i++;let closed=false
   while(i<lines.length){const close=lines[i].match(/^ {0,3}(\x60{3,}|~{3,})[ \t]*$/);if(close&&close[1][0]===f[1][0]&&close[1].length>=f[1].length){i++;closed=true;break}code.push(lines[i++])}
   blocks.push(closed?{type:'code',language:f[2]||null,text:code.join('\n'),start:first,end:i}:{type:'literal',text:lines.slice(first,i).join('\n'),start:first,end:i});continue
  }
  if(indented(line)){
   const code=[]
   while(i<lines.length){
    if(indented(lines[i])){code.push(lines[i++].replace(/^(?: {4}|\t)/,''));continue}
    if(!lines[i].trim()&&indented(lines[i+1]??'')){code.push('');i++;continue}
    break
   }
   blocks.push({type:'code',language:null,text:code.join('\n'),start:first,end:i});continue
  }
  const t=tableAt(i)
  if(t){
   i+=2;const rows=[]
   while(i<lines.length){const row=cells(lines[i]);if(!row||row.length!==t.header.length)break;rows.push(row);i++}
   blocks.push({type:'table',...t,rows,start:first,end:i});continue
  }
  const hd=heading(line)
  if(hd){i++;blocks.push({type:'heading',level:Math.max(2,hd[1].length),text:hd[2],start:first,end:i});continue}
  if(rule(line)){i++;blocks.push({type:'rule',start:first,end:i});continue}
  if(quote(line)){
   const items=[];while(i<lines.length&&quote(lines[i]))items.push(lines[i++].replace(/^ {0,3}> ?/,''))
   blocks.push({type:'quote',text:items.join('\n'),start:first,end:i});continue
  }
  if(bullet(line)||ordered(line)){
   const ord=ordered(line),items=[]
   while(i<lines.length&&(ord?ordered(lines[i]):bullet(lines[i]))){items.push(ord?ordered(lines[i])[2]:lines[i].replace(/^ {0,3}[-*+]\s+/,''));i++}
   blocks.push({type:'list',ordered:!!ord,number:ord?Number(ord[1]):null,items,start:first,end:i});continue
  }
  const paragraph=[lines[i++]]
  while(i<lines.length&&lines[i].trim()&&!special(i))paragraph.push(lines[i++])
  blocks.push({type:'paragraph',text:paragraph.join('\n'),start:first,end:i})
 }
 return blocks
}
function texts(block){
 if(block.type==='table')return [...block.header,...block.rows.flat()]
 if(block.type==='list')return block.items
 if(['heading','quote','paragraph'].includes(block.type))return [block.text]
 return []
}
export function editorialLinks(markdown){
 return [...new Set(parseEditorialMarkdown(markdown).flatMap(b=>texts(b).flatMap(t=>parseInline(t).filter(x=>x.type==='link'&&x.href).map(x=>x.href))))]
}
const themes={
 light:{text:'text-slate-700',heading:'text-slate-950',link:'text-emerald-700',border:'border-slate-200',head:'bg-slate-100',panel:'bg-slate-50',quote:'border-emerald-500 bg-emerald-50/60'},
 dark:{text:'text-slate-300',heading:'text-slate-100',link:'text-indigo-300',border:'border-white/10',head:'bg-white/10',panel:'bg-white/5',quote:'border-indigo-400 bg-indigo-400/10'}
}
function inline(text,style,allowed,origin){
 return parseInline(text).map((token,i)=>{
  if(token.type==='text')return token.text
  if(token.type==='link'){
   let href=token.href
   if(href&&origin&&!href.startsWith('/')){const u=new URL(href);if(u.origin===origin)href=safeEditorialHref(u.pathname+u.search+u.hash)}
   const local=href?.startsWith('/')
   if(!href||(local&&allowed&&!allowed.has(href)))return h('span',{key:i},token.text)
   return h('a',{key:i,href,className:style.link+' underline underline-offset-4 break-words',...(!local?{target:'_blank',rel:'noopener noreferrer'}:{})},token.text)
  }
  if(token.type==='code')return h('code',{key:i,className:style.panel+' rounded px-1 font-mono break-words'},token.text)
  return h(token.type,{key:i},token.text)
 })
}
export function EditorialMarkdown({markdown,theme='light',allowedInternalPaths=null,siteOrigin=null}){
 const style=themes[theme]??themes.light,allowed=allowedInternalPaths===null?null:new Set(allowedInternalPaths)
 const children=parseEditorialMarkdown(markdown).map((b,i)=>{
  const k={key:i},inl=t=>inline(t,style,allowed,siteOrigin)
  if(b.type==='heading')return h('h'+b.level,{...k,className:style.heading+' mt-10 text-xl sm:text-2xl font-semibold break-words'},inl(b.text))
  if(b.type==='rule')return h('hr',{...k,className:style.border+' my-8'})
  if(b.type==='quote')return h('blockquote',{...k,className:style.quote+' border-l-4 p-4 my-6 whitespace-pre-line break-words'},inl(b.text))
  if(b.type==='list')return h(b.ordered?'ol':'ul',{...k,...(b.ordered?{start:b.number}:{}),className:(b.ordered?'list-decimal':'list-disc')+' my-5 pl-6 space-y-2 break-words'},b.items.map((t,j)=>h('li',{key:j},inl(t))))
  if(b.type==='code'||b.type==='literal')return h('pre',{...k,className:style.panel+' '+style.border+' my-6 border rounded-lg p-4 overflow-x-auto max-w-full text-sm',tabIndex:0,'aria-label':b.type==='literal'?'Unformatted source':b.language?'Code: '+b.language:'Code or formula'},h('code',b.language?{className:'language-'+b.language}:null,b.text))
  if(b.type==='table'){
   const cell=(tag,t,j)=>h(tag,{key:j,...(tag==='th'?{scope:'col'}:{}),style:{textAlign:b.align[j]},className:style.border+' border px-3 py-2 align-top break-words'},inl(t))
   return h('div',{...k,className:'my-6 overflow-x-auto max-w-full',tabIndex:0,role:'region','aria-label':'Editorial table'},h('table',{className:'w-full border-collapse text-sm'},h('thead',{className:style.head},h('tr',null,b.header.map((t,j)=>cell('th',t,j)))),h('tbody',null,b.rows.map((row,j)=>h('tr',{key:j},row.map((t,c)=>cell('td',t,c)))))))
  }
  return h('p',{...k,className:'my-5 leading-8 whitespace-pre-line break-words'},inl(b.text))
 })
 return h('div',{className:style.text+' min-w-0 max-w-full','data-editorial-renderer':RENDERER_VERSION},children)
}
