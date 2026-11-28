const cls = 'card-body'

async function cardBody () {
  return class CardBody extends this.app.baseClass.MpaWidget {
    constructor (options) {
      super(options)
      this.selector = '.' + cls
      this.component.normalizeAttr(this.params, { tag: 'div', cls })
      this.params.attr.padding = this.params.attr.padding ?? 'all-2 all-4-md'
    }
  }
}

export default cardBody
