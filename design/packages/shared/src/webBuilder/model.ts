export const labels = {
  Section:'區段', Container:'容器', Stack:'堆疊', Grid:'網格', Columns:'分欄', Heading:'標題', Text:'文字',
  Image:'圖片', Video:'影片', Icon:'圖示', Button:'按鈕', Link:'連結', Navigation:'導覽列', Menu:'選單',
  Footer:'頁尾', Card:'卡片', List:'清單', Table:'表格', Tabs:'分頁', Accordion:'摺疊面板', Carousel:'輪播',
  Form:'表單', Input:'輸入欄', Select:'選項', Checkbox:'核取方塊', Switch:'開關', Submit:'提交', Code:'程式碼',
  Chart:'圖表', Pricing:'價格表', Testimonial:'推薦語', Gallery:'相簿', Spacer:'留白', Search:'搜尋', Theme:'主題',
  Motion:'動態效果', Tour:'導覽', Toast:'通知', Language:'語言', Map:'地圖'
} as const
export type Kind = keyof typeof labels
export const kinds = Object.keys(labels) as Kind[]
export const containers: Kind[] = ['Section','Container','Stack','Grid','Columns','Navigation','Menu','Footer','Card','Form','Accordion']
export type Width = 'wide' | 'tablet' | 'phone'
export interface Block {
  id: string
  kind: Kind
  name: string
  text: string
  alt: string
  binding: string
  destination: string
  asset: string
  hidden: boolean
  locked: boolean
  disabled: boolean
  color: string
  background: string
  hover: string
  align: 'left' | 'center' | 'right'
  padding: number
  radius: number
  gap: number
  font: number
  columns: number
  width: Record<Width, number>
  children: Block[]
}
export interface Page { id: string; title: string; description: string; blocks: Block[] }
export interface Project {
  format: 'worldlens-web-1'
  id: string
  name: string
  accent: string
  pages: Page[]
  data: Record<string,string>
  assets: Record<string,string>
}
let sequence = 0
export function uid() {
  return 'w' + Date.now().toString(36) + (++sequence).toString(36) + Math.random().toString(36).slice(2,8)
}
export function block(kind: Kind, text: string = kind): Block {
  return { id:uid(), kind, name:kind, text, alt:'', binding:'', destination:'', asset:'',
    hidden:false, locked:false, disabled:false, color:'', background:'', hover:'', align:'left',
    padding:kind === 'Card' ? 24 : 8, radius:16, gap:12, font:kind === 'Heading' ? 32 : 16,
    columns:2, width:{wide:100,tablet:100,phone:100}, children:[] }
}
export function newPage(title: string): Page { return {id:uid(), title, description:'', blocks:[]} }
export function createProject(name = 'Field journal', blank = false): Project {
  const home = newPage('Home')
  if (!blank) {
    const card = block('Card','')
    card.children = [block('Heading','Chart a new course'),block('Text','A field guide to our shared world.'),block('Theme','Change theme')]
    home.blocks.push(card)
  }
  return { format:'worldlens-web-1', id:uid(), name, accent:'#14695e', pages:[home], data:{}, assets:{} }
}
export function flatten(list: Block[]): Block[] {
  return list.flatMap(item => [item,...flatten(item.children)])
}
export function duplicate(source:Block) {
  const copy = JSON.parse(JSON.stringify(source)) as Block
  for (const item of flatten([copy])) item.id = uid()
  return copy
}
export function listFor(list:Block[], id:string):Block[] | undefined {
  for (const item of list) {
    if (item.id === id) return list
    const nested = listFor(item.children,id)
    if (nested) return nested
  }
}
export const raster = /^data:image\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/
export function parseProject(json:string):Project {
  function requireValid(condition:unknown):asserts condition {
    if (!condition) throw new Error('Invalid project or limit exceeded')
  }
  requireValid(json.length <= 4_000_000)
  const p = JSON.parse(json) as Project
  const ids = new Set<string>()
  function id(value:string) {
    requireValid(typeof value === 'string' && /^w[a-z0-9]{1,48}$/.test(value) && !ids.has(value))
    ids.add(value)
  }
  function string(value:unknown) { requireValid(typeof value === 'string' && value.length <= 32000) }
  function color(value:string) { requireValid(typeof value === 'string' && /^#[a-f0-9]{6}$/i.test(value)) }
  function shape(obj:object, fields:string[]) {
    requireValid(obj && typeof obj === 'object' && !Array.isArray(obj) && Object.keys(obj).length === fields.length && fields.every(key => Object.hasOwn(obj,key)))
  }
  shape(p,['format','id','name','accent','pages','data','assets'])
  requireValid(p.format === 'worldlens-web-1' && Array.isArray(p.pages) && p.pages.length > 0 && p.pages.length <= 64)
  id(p.id)
  string(p.name)
  color(p.accent)
  for (const record of [p.data,p.assets]) {
    requireValid(record && typeof record === 'object' && !Array.isArray(record))
    for (const [key,value] of Object.entries(record)) {
      requireValid(/^[\p{L}\d ._-]{1,120}$/u.test(key) && !(key in Object.prototype))
      if (record === p.data) string(value)
      else requireValid(typeof value === 'string' && raster.test(value))
    }
  }
  const fields = Object.keys(block('Text'))
  function nodes(items:Block[], depth:number) {
    requireValid(Array.isArray(items) && depth <= 20)
    for (const b of items) {
      shape(b,fields)
      id(b.id)
      requireValid(ids.size <= 2000 && kinds.includes(b.kind) && ['left','center','right'].includes(b.align))
      for (const value of [b.hidden,b.locked,b.disabled]) requireValid(typeof value === 'boolean')
      for (const value of [b.alt,b.name,b.binding,b.destination,b.text,b.asset]) string(value)
      for (const value of [b.color,b.background,b.hover]) if (value !== '') color(value)
      shape(b.width,['wide','tablet','phone'])
      for (const n of [b.padding,b.gap,b.radius,b.font,b.columns,...Object.values(b.width)])
        requireValid(Number.isInteger(n) && n >= 0 && n <= 128)
      requireValid(b.columns >= 1 && b.font >= 1 && Object.values(b.width).every(w => w >= 1 && w <= 100))
      nodes(b.children,depth+1)
      requireValid(!b.children.length || containers.includes(b.kind))
    }
  }
  for (const page of p.pages) {
    shape(page,['id','title','description','blocks'])
    id(page.id)
    string(page.title)
    string(page.description)
    nodes(page.blocks,0)
  }
  return p
}
