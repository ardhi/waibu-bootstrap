async function sidebar () {
  return class Sidebar extends this.app.baseClass.MpaWidget {
    constructor (options) {
      super(options)
      this.component.normalizeAttr(this.params, { tag: 'div', flex: 'column' })
      this.params.attr.class = this.params.attr.class ?? []
      this.params.attr.class.push('sidebar')
    }

    renderMiniLine = (item) => {
      const { req } = this.component
      const { kebabCase, omit, merge } = this.app.lib._
      const { isSet } = this.app.lib.aneka
      const line = []
      if (item.divider || item.title === '-') {
        return '<c:li class="nav-item"><c:hr margin="y:2"/></c:li>'
      }
      const cmp = kebabCase(item.component ?? 'navItem')
      const icon = item.icon
      const attr = { margin: 'all:0' }
      if (this.params.attr.divider) attr.border = `side:${item.bottom ? 'top' : 'bottom'}`
      if (this.params.attr.expanded) attr.rounded = 'width:0'
      merge(attr, omit(item, ['component', 'icon', 'ohref', 'html']))
      if (this.params.attr.text && !attr.active) attr.text = this.params.attr.text
      if (!isSet(attr.active)) attr.active = item.ohref && this.component.req.url.split('?')[0].startsWith(item.ohref ?? '')
      if (!attr.active) attr.background = 'color:transparent'
      if (req.darkMode) attr.color = 'var(--bs-light)'
      else {
        attr.color = 'var(--bs-body-color)'
        if (this.params.attr.contrast === 'dark') attr.color = attr.active ? 'var(--bs-dark)' : 'var(--bs-light)'
        else if (this.params.attr.contrast === 'light') attr.color = attr.active ? 'var(--bs-light)' : 'var(--bs-dark)'
      }
      line.push(`<c:${cmp}`)
      for (const k in attr) {
        if (k.endsWith('tooltip')) line.push(`tooltip-placement="${this.params.attr.side === 'end' ? 'left' : 'right'}"`)
        if ((k === 'dropdown' && !cmp.includes('dropdown')) || k === 'children') {
          line.push('dropdown-dir="end"', 'dropdown-auto-close="outside"')
        }
        if (k === 'children') continue
        line.push(attr[k] === true ? k : `${k}="${attr[k]}"`)
      }
      if (cmp.includes('dropdown')) line.push('dropdown-dir="end"')
      line.push('>')
      if (icon) {
        if (this.params.attr.expanded) line.push(`<c:icon name="${icon}" />`)
        else line.push(`<c:icon name="${icon}" />`)
      }
      if (item.children) {
        line.push('<c:dropdown-item header t:content="' + item.title + '" />')
        line.push('<c:dropdown-item divider padding="all:0" />')
        for (const child of item.children) {
          if (child.title === '-') line.push('<c:dropdown-item divider padding="all:0" />')
          else line.push(`<c:dropdown-item href="${child.href ?? ''}" t:content="${child.title}" />`)
        }
      } else line.push(item.html ?? '')
      line.push(`</c:${cmp}>`)
      return line.join(' ')
    }

    renderMini = (items) => {
      const body = []
      const bottoms = items.filter(item => item.bottom)
      const tops = items.filter(item => !item.bottom)
      this.params.attr.align = this.params.attr.align ?? 'center'
      this.params.attr.margin = 'all-0'
      body.push(`<c:nav tag="ul" flex="column" margin="bottom:auto top:2" text="align:${this.params.attr.align}" type="pills" ${this.params.attr.expanded ? '' : 'padding="all:1"'}>`)
      body.push(...tops.map(item => this.renderMiniLine(item)))
      body.push('</c:nav>')

      if (bottoms.length > 0) {
        body.push(`<c:nav tag="ul" flex="column" text="align:${this.params.attr.align}" type="pills" ${this.params.attr.expanded ? '' : 'padding="all:1"'} ${this.params.attr.fancyProfile ? 'fancy-profile' : ''}>`)
        body.push(...bottoms.map(item => this.renderMiniLine(item)))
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
