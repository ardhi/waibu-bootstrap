import { mask } from './video.js'

export async function buildImg () {
  const { omit, last } = this.app.lib._
  const cls = 'img'
  this.selector = `img[class^='${cls}']`
  this.component.normalizeAttr(this.params, { tag: 'img' })
  if (this.params.attr.responsive) this.params.attr.class.push(`${cls}-fluid`)
  if (this.params.attr.thumbnail) this.params.attr.class.push(`${cls}-thumbnail`)
  if (this.params.attr.elClass) this.params.attr.class.push(this.params.attr.elClass)
  if (this.params.attr.holder) {
    if (!this.params.attr.holder.includes('?')) this.params.attr.holder += '?theme=industrial'
    this.params.attr.dataSrc = `holder.js/${this.params.attr.holder}`
  }
  delete this.params.attr.holder
  let ratio = ''
  if (this.params.attr.ratio) {
    ratio = `ratio ratio-${this.params.attr.ratio}`
    this.params.attr.style.objectFit = 'cover'
  }
  if (this.params.attr.popup || this.params.attr.popupSrc) {
    const src = this.params.attr.popupSrc ?? this.params.attr.src
    this.params.attr.role = 'button'
    this.params.attr['@click'] = 'await click()'
    this.params.attr['x-data'] = `{ async click () {
      const id = wmpa.randomId()
      const body = '<c:modal fullscreen=md scroll size=lg id=' + id + '><c:img-popup responsive src=\\'${src}\\' /></c:modal>'
      return await wbs.openModal(id, body)
    }}`
  }
  if (this.params.attr.linkOnly) {
    this.params.tag = 'a'
    this.params.attr.href = '#'
    this.params.html = last(this.params.attr.src.split('?')[0].split('#')[0].split('/'))
    this.params.attr = omit(this.params.attr, ['linkOnly', 'responsive', 'thumbnail', 'elClass', 'ratio', 'holder', 'src'])
    return
  }
  if (!this.params.attr.noWrapper) {
    this.params.prepend = '<div style="height:100%;" ' +
      `class="d-flex justify-content-center align-items-center ${this.params.attr.elClass || ''} ${ratio}">`
    const cover = this.params.attr.title ? (await mask.call(this)) : ''
    this.params.append = `${cover}</div>`
  }
}

async function img () {
  return class Img extends this.app.baseClass.MpaWidget {
    build = async () => {
      await buildImg.call(this)
    }
  }
}

export default img
