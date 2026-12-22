export function renderMenu (item, asSidebar = true) {
  const { req } = this.component
  const { kebabCase, omit, merge } = this.app.lib._
  const { getPluginPrefix, routePath } = this.app.waibu
  const line = []
  if (item.divider || item.title === '-') {
    return '<c:li class="nav-item"><c:hr margin="y:2"/></c:li>'
  }
  const url = req.url.split('?')[0].split('#')[0]
  const cmp = kebabCase(item.component ?? 'navItem')
  const icon = item.icon
  const attr = { margin: 'all:0', dim: this.params.attr.itemDim ?? 'width:100' }
  if (this.params.attr.divider) attr.border = `side:${item.bottom ? 'top' : 'bottom'}`
  if (this.params.attr.expanded) attr.rounded = 'width:0'
  merge(attr, omit(item, ['component', 'icon', 'ohref', 'html']))
  if (asSidebar) {
    if (item.children) {
      const routes = item.children.map(child => routePath((child.href ?? '').split('?')[0].split('#')[0]))
      if (routes.includes(url)) attr.active = true
    } else if (item.ns) { // guess...
      let path = '/' + getPluginPrefix(item.ns)
      if (url.startsWith(path)) attr.active = true
      if (!attr.active) {
        path = '/' + getPluginPrefix('waibuAdmin') + path
        if (url.startsWith(path)) attr.active = true
      }
    }
  }
  if (this.params.attr.text && !attr.active && !req.darkMode) attr.text = this.params.attr.text
  if (!req.darkMode && attr.active) {
    if (this.params.attr.activeBackground) attr.background = this.params.attr.activeBackground
    if (this.params.attr.activeText) attr.text = this.params.attr.activeText
  }

  line.push(`<c:${cmp}`)
  for (const k in attr) {
    if (k.endsWith('tooltip')) line.push(`tooltip-placement="${this.params.attr.side === 'end' ? 'left' : 'right'}"`)
    if ((k === 'dropdown' && !cmp.includes('dropdown')) || k === 'children') {
      if (asSidebar) line.push('dropdown-dir="end"', 'dropdown-auto-close="outside"')
      else line.push('dropdown')
    }
    if (k === 'children') continue
    line.push(attr[k] === true ? k : `${k}="${attr[k]}"`)
  }
  if (!asSidebar && item.title) line.push(`t:content="${item.title}"`)
  if (cmp.includes('dropdown') && asSidebar) line.push('dropdown-dir="end"')
  line.push('>')
  if (icon && asSidebar) {
    if (this.params.attr.expanded) line.push(`<c:icon name="${icon}" />`)
    else line.push(`<c:icon name="${icon}" />`)
  }
  if (item.children) {
    if (asSidebar) {
      line.push('<c:dropdown-item header t:content="' + item.title + '" />')
      line.push('<c:dropdown-item divider padding="all:0" />')
    }
    for (const child of item.children) {
      const href = routePath((child.href ?? '').split('?')[0].split('#')[0])
      const active = child.href && url === href
      if (child.title === '-') line.push('<c:dropdown-item divider padding="all:0" />')
      else line.push(`<c:dropdown-item href="${child.href ?? ''}" t:content="${child.title}" ${active ? 'active' : ''} />`)
    }
  } else if (item.html) line.push(item.html ?? '')
  line.push(`</c:${cmp}>`)
  return line.join(' ')
}

async function sidebar () {
  return class Sidebar extends this.app.baseClass.MpaWidget {
    constructor (options) {
      super(options)
      this.component.normalizeAttr(this.params, { tag: 'aside', flex: 'column' })
      this.params.attr.class = this.params.attr.class ?? []
      this.params.attr.class.push('sidebar')
    }

    renderMini = (items) => {
      const body = []
      const bottoms = items.filter(item => item.bottom)
      const tops = items.filter(item => !item.bottom)
      this.params.attr.align = this.params.attr.align ?? 'center'
      this.params.attr.margin = 'all-0'
      body.push(`<c:nav tag="ul" flex="column" margin="bottom:auto top:2" text="align:${this.params.attr.align}" type="pills" ${this.params.attr.expanded ? '' : 'padding="all:1"'}>`)
      body.push(...tops.map(item => renderMenu.call(this, item)))
      body.push('</c:nav>')

      if (bottoms.length > 0) {
        body.push(`<c:nav tag="ul" flex="column" text="align:${this.params.attr.align}" type="pills" ${this.params.attr.expanded ? '' : 'padding="all:1"'} ${this.params.attr.fancyProfile ? 'fancy-profile' : ''}>`)
        body.push(...bottoms.map(item => renderMenu.call(this, item)))
        body.push('</c:nav>')
      }
      return body.join('\n')
    }

    build = async () => {
      const { generateId } = this.app.lib.aneka
      const { base64JsonDecode } = this.app.waibu
      this.params.attr.margin = this.params.attr.margin ?? 'all-3'
      this.params.attr.style.position = 'sticky'
      this.params.attr.style.top = 0
      this.params.attr.style['z-index'] = 1020
      if (this.params.attr.side === 'end') this.params.attr.style.right = 0
      else this.params.attr.style.left = 0
      this.params.attr.dim = 'height:viewport'
      this.params.attr.id = generateId('alpha')
      if (this.params.attr.contrast === true) this.params.attr.contrast = 'dark'
      const html = []
      const items = this.params.attr.options ? base64JsonDecode(this.params.attr.options) : []
      if (this.params.attr.autoFill) {
        const sidebar = [...this.component.locals.sidebar]
        if (sidebar.length === 0) sidebar.push(...this.component.locals.menu.pages)
        items.push(...sidebar)
      }

      if (this.params.attr.mini) {
        html.push(this.renderMini(items))
      } else {
        this.params.attr.style.width = this.params.attr.style.width ?? '280px'
      }
      this.params.html = await this.component.buildSentence(`<c:div dim="height:100" flex="column">\n${this.params.html}\n${html.join('\n')}\n</c:div>`)
    }
  }
}

export default sidebar
