async function fieldset () {
  return class Fieldset extends this.app.baseClass.MpaWidget {
    constructor (options) {
      super(options)
      this.component.normalizeAttr(this.params, { tag: 'fieldset' })
      this.params.attr.legendType = this.params.attr.legendType ?? '6'
    }

    build = async () => {
      const { req } = this.component
      const { omit } = this.app.lib._
      const { groupAttrs } = this.app.waibuMpa
      const group = groupAttrs(this.params.attr, ['grid', 'legend', 'card', 'wrapper'])
      group.grid = group.grid ?? {}
      group.grid.gutter = group.grid.gutter ?? req.getSetting('waibuBootstrap:widget.fieldset.gridGutter')
      this.params.html = await this.component.buildTag({ tag: 'gridRow', attr: group.grid, html: this.params.html })
      this.params.noTag = true
      if (group.card) {
        let sentence = `
          <c:card-header tag="h6" content="${this.params.attr.legend}" />
          <c:card-body padding="all:2 all:4-md">${this.params.html}</c:card-body>
        `
        if (!this.params.attr.legend) {
          sentence = `
            <c:card-body padding="all:2 all:4-md">${this.params.html}</c:card-body>
          `
        }
        const html = await this.component.buildSentence(sentence)
        this.params.html = await this.component.buildTag({ tag: 'card', attr: group.card, html })
        this.params.html = await this.component.buildSentence(`<c:grid-col col="12">${this.params.html}</c:grid-col>`)
      } else {
        group.legend.margin = group.legend.margin ?? 'start-3'
        const legend = this.params.attr.legend ? (await this.component.buildTag({ tag: 'heading', attr: group.legend, html: group._.legend })) : ''
        this.params.html = `${legend}\n${this.params.html}`
        this.params.attr.margin = this.params.attr.margin ?? req.getSetting('waibuBootstrap:widget.fieldset.margin')
        this.params.html = await this.component.buildSentence(`<c:div margin="${this.params.attr.margin}">${this.params.html}</c:div>`)
      }
      if (group.wrapper) {
        this.params.html = await this.component.buildTag({ tag: 'div', attr: group.wrapper, html: this.params.html })
      }
      this.params.attr = omit(group._, ['legend', 'card', 'wrapper'])
    }
  }
}

export default fieldset
