const cls = 'card-body'

async function cardBody () {
  return class CardBody extends this.app.baseClass.MpaWidget {
    constructor (options) {
      super(options)
      this.selector = '.' + cls
      this.component.normalizeAttr(this.params, { tag: 'div', cls })
      const { req } = this.component
      this.params.attr.padding = this.params.attr.padding ?? req.getSetting('waibuBootstrap:widget.cardBody.padding')
    }
  }
}

export default cardBody
