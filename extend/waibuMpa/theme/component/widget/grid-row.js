export function buildCol () {
  const width = { auto: '-auto' }
  for (let i = 1; i <= 12; i++) width[i] = `-${i}`
  return width
}
const cls = 'row'
const col = buildCol()

async function gridRow () {
  return class GridRow extends this.app.baseClass.MpaWidget {
    constructor (options) {
      super(options)
      this.selector = '.' + cls
      const { req } = this.component
      this.component.normalizeAttr(this.params, { tag: 'div', cls })
      this.params.attr.gutter = this.params.attr.gutter ?? req.getSetting('waibuBootstrap:widget.gridRow.gutter')
      if (this.params.attr.noGutter) delete this.params.attr.gutter
      const item = col[this.params.attr.col]
      if (item) this.params.attr.class.push(`row-cols${item}`)
    }
  }
}

export default gridRow
