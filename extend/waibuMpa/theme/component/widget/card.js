const cls = 'card'

async function card () {
  return class Card extends this.app.baseClass.MpaWidget {
    constructor (options) {
      super(options)
      this.selector = '.' + cls
      this.component.normalizeAttr(this.params, { tag: 'div', cls })
    }

    build = async () => {
      const { $, req } = this.component
      const children = $(`<div>${this.params.html}</div>`).children()
      this.params.attr.border = this.params.attr.border ?? req.getSetting('waibuBootstrap:widget.card.border')
      this.params.attr.shadow = this.params.attr.shadow ?? req.getSetting('waibuBootstrap:widget.card.shadow')
      this.params.html = children.each(function (idx) {
        if (idx === 0 && this.name === 'img') $(this).addClass('card-img-top')
        if ($(this).hasClass('list-group')) $(this).addClass('list-group-flush')
        if (idx === (children.length - 1) && this.name === 'img') $(this).addClass('card-img-bottom')
      }).parent().html()
    }
  }
}

export default card
