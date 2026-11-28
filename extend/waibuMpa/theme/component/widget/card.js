const cls = 'card'

async function card () {
  return class Card extends this.app.baseClass.MpaWidget {
    constructor (options) {
      super(options)
      this.selector = '.' + cls
      this.component.normalizeAttr(this.params, { tag: 'div', cls })
      this.params.attr.border = this.params.attr.border ?? true
      if (this.params.attr.noBorder) delete this.params.attr.border
    }

    build = async () => {
      const { $ } = this.component
      const children = $(`<div>${this.params.html}</div>`).children()
      this.params.html = children.each(function (idx) {
        if (idx === 0 && this.name === 'img') $(this).addClass('card-img-top')
        if ($(this).hasClass('list-group')) $(this).addClass('list-group-flush')
        if (idx === (children.length - 1) && this.name === 'img') $(this).addClass('card-img-bottom')
      }).parent().html()
    }
  }
}

export default card
