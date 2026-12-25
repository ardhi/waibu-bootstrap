import { buildMenu, autoCloses } from './dropdown.js'
const cls = 'nav-item'

async function navItem () {
  return class NavItem extends this.app.baseClass.MpaWidget {
    constructor (options) {
      super(options)
      const { groupAttrs } = this.app.waibuMpa
      this.selector = '.' + cls
      const group = groupAttrs(this.params.attr, ['btn'])
      const linkCls = group.btn ? `btn ${group.btn.color ? ('btn-' + group.btn.color) : ''} ${group.btn.size ? ('btn-' + group.btn.size) : ''}` : 'nav-link'
      this.component.normalizeAttr(this.params, { tag: 'a', cls: linkCls, href: this.params.attr.href ?? '#' })
    }

    build = async () => {
      const { isString, isEmpty } = this.app.lib._
      const { groupAttrs } = this.app.waibuMpa
      const { routePath, findRoute } = this.app.waibu
      const { breakNsPath, buildNsPath } = this.app.bajo
      const { $ } = this.component
      const group = groupAttrs(this.params.attr, ['dropdown', 'badge', 'btn'])
      if ((group.dropdown ?? {}).autoClose === true) group.dropdown.autoClose = 'true'
      if (this.params.attr.color) this.params.attr.style.color = this.params.attr.color
      this.params.attr = group._
      if (this.params.attr.href === true) this.params.attr.href = '#'
      if (this.params.attr.ohref === true) this.params.attr.ohref = '#'
      if (this.app.waibu &&
        this.params.attr.href &&
        this.params.attr.ohref &&
        !this.params.attr.ohref.startsWith('/') &&
        !this.params.attr.href.startsWith('#') &&
        !this.params.attr.href.startsWith('http://') &&
        !this.params.attr.href.startsWith('https://')) {
        const route = findRoute(this.params.attr.ohref)
        if (route) {
          const { ns, subNs, subSubNs, realFullPath } = breakNsPath(this.params.attr.ohref)
          this.params.attr.href = routePath(buildNsPath({ ns, subNs, subSubNs, path: realFullPath }))
        }
      }
      if (group.dropdown) {
        this.params.attr.class.push('dropdown-toggle')
        this.params.attr.role = 'button'
        this.params.attr.dataBsToggle = 'dropdown'
        this.params.attr.ariaExpanded = 'false'
        console.log(group.dropdown.autoClose, autoCloses)
        if (group.dropdown.autoClose && autoCloses.includes(group.dropdown.autoClose)) this.params.attr.dataBsAutoClose = group.dropdown.autoClose
        this.params.dropdownMenu = this.params.html
        // find icon
        const icon = $(`<div>${this.params.html}</div>`).find('i').prop('outerHTML') ?? ''
        this.params.dropdown = group.dropdown
        this.params.html = ''
        if (!isEmpty(icon)) this.params.html += icon + ' '
        if (!isEmpty(this.params.attr.content)) this.params.html += this.params.attr.content
        this.params.content = this.params.html.trim()
      }
      if (isString(this.params.attr.open)) {
        const [id, toggle = 'modal'] = this.params.attr.open.split(':')
        this.params.attr.dataBsTarget = `#${id}`
        this.params.attr.dataBsToggle = toggle
        this.params.attr.ariaControls = id
      }
      const center = (group.btn ?? {}).size ? ' d-flex align-items-center' : ' '
      this.params.prepend = `<li class="${cls}${center}${group.dropdown ? ' dropdown' : ''}${(group.dropdown ?? {}).dir ? (' drop' + group.dropdown.dir) : ''} ${this.params.attr.centered ? 'd-flex align-items-center' : ''}">`
      this.params.append = '</li>'
      if (group.badge) {
        group.badge.color = group.badge.color ?? 'danger'
        group.badge.content = group.badge.content ?? ''
        const badge = await this.component.buildSentence(`<c:badge position="relative top-0 start-0 true" rounded="type:pill" background="color:${group.badge.color}" t:content="${group.badge.content}" />`)
        this.params.html += badge
      }
      delete this.params.attr.dropdown
    }

    static async after (params = {}) {
      if (!params.dropdown) return
      params.dropdown.menuTag = 'div'
      const $ = this.$
      const items = []
      $(`<div>${params.dropdownMenu}</div>`).children().each(function () {
        if (this.name !== 'i') items.push($(this).prop('outerHTML'))
      })
      const menu = await buildMenu.call(this, { attr: params.dropdown, html: items.join('\n') })
      return `${params.result}${menu}`
    }
  }
}

export default navItem
