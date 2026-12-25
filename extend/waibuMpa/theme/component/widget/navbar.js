import { breakpoints, parseSimple } from '../method/after-build-tag/_lib.js'
import { renderMenu } from './sidebar.js'
const cls = 'navbar'

async function navbar () {
  return class Navbar extends this.app.baseClass.MpaWidget {
    constructor (options) {
      super(options)
      this.selector = '.' + cls
      this.component.normalizeAttr(this.params, { tag: 'nav', cls })
    }

    autoFillMenu = async (items) => {
      const body = []
      const bottoms = items.filter(item => item.bottom)
      const tops = items.filter(item => !item.bottom)
      body.push(...tops.map(item => renderMenu.call(this, item, false)))

      if (bottoms.length > 0) {
        body.push(...bottoms.map(item => renderMenu.call(this, item, false)))
      }
      return await this.component.buildSentence(body, undefined, { wrapped: true })
    }

    build = async () => {
      const { omit, cloneDeep, isEmpty } = this.app.lib._
      const { numUnit } = this.app.bajo
      const { generateId } = this.app.lib.aneka
      const { groupAttrs } = this.app.waibuMpa
      const { $ } = this.component

      this.params.group = groupAttrs(this.params.attr, ['container', 'drawer', 'toggler'])
      this.params.group.toggler = this.params.group.toggler ?? {}
      this.params.attr = cloneDeep(this.params.group._)
      if (this.params.attr.expandable === true) this.params.attr.expandable = 'md'
      let type = 'collapse'
      if (this.params.attr.drawer) {
        type = 'offcanvas'
        delete this.params.attr.scroll
      }

      const brand = $(`<div>${this.params.html}</div>`).find('#navbar-brand').prop('innerHTML') || ''
      let startHtml = $(`<div>${this.params.html}</div>`).find('#navbar-start').prop('innerHTML') || ''
      const endHtml = $(`<div>${this.params.html}</div>`).find('#navbar-end').prop('innerHTML') || ''
      if (isEmpty(startHtml) && this.params.attr.autoFill) startHtml = await this.autoFillMenu(this.component.locals.menu.pages)
      const mobileOnly = this.params.attr.mobileOnly ? 'd-md-none' : ''
      if (this.params.attr.expandable && breakpoints.includes(this.params.attr.expandable)) {
        this.params.attr.class.push(parseSimple.call(this, { cls: `${cls}-expand`, value: this.params.attr.expandable, values: breakpoints }))
        const id = generateId('alpha')
        if (this.params.group.drawer) this.params.group.drawer.id = id
        const btn = `<button class="navbar-toggler" type="button" data-bs-toggle="${type}" ${this.params.group.toggler.themeMode ? ('data-bs-theme="' + this.params.group.toggler.themeMode + '"') : ''} ` +
          `data-bs-target="#${id}" aria-controls="${id}"${this.params.attr.drawer ? '' : ' aria-expanded="false"'} aria-label="${this.component.req.t('toggleNavigation')}">` +
          '<span class="navbar-toggler-icon"></span></button>'
        const scroll = this.params.attr.scroll ? `style="--bs-scroll-height: ${numUnit(this.params.attr.scroll, 'px')};"` : ''
        let html = `${isEmpty(mobileOnly) ? '' : '<ul class="navbar-nav me-auto"></ul>'}<ul class="navbar-nav me-auto ${scroll === '' ? '' : 'navbar-nav-scroll'} ${mobileOnly}` +
          `" ${scroll}>${startHtml}</ul>\n<ul class="navbar-nav">${endHtml}</ul>`
        if (type === 'offcanvas') html = await this.component.buildTag({ tag: 'drawer', attr: this.params.group.drawer, html: `${startHtml}\n${endHtml}` })
        else html = `<div class="collapse navbar-collapse" id="${id}">${html}</div>`
        this.params.html = `${brand}${btn}${html}`
      } else {
        this.params.html = `${brand}<ul class="nav ${mobileOnly}">${startHtml}</ul><ul class="nav">${endHtml}</ul>`
      }
      this.params.attr = omit(this.params.attr, ['container'])
    }

    static async after (params = {}) {
      let result = params.result
      if (params.group.container) {
        result = await this.buildTag({ tag: 'container', attr: params.group.container, html: '---' })
        result = result.replace('---', params.html)
        result = `<${params.tag}${params.attrs}>${result}</${params.tag}>`
      }
      return result
    }
  }
}

export default navbar
