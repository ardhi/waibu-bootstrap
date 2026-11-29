async function fieldset () {
  return class Fieldset extends this.app.baseClass.MpaWidget {
    constructor (options) {
      super(options)
      this.component.normalizeAttr(this.params, { tag: 'fieldset' })
      this.params.attr.legendType = this.params.attr.legendType ?? '6'
      this.params.attr.margin = this.params.attr.margin ?? 'bottom-4'
    }

    build = async () => {
      const { omit } = this.app.lib._
      const { groupAttrs } = this.app.waibuMpa
      const group = groupAttrs(this.params.attr, ['grid', 'legend', 'card'])
      group.grid = group.grid ?? {}
      this.params.html = await this.component.buildTag({ tag: 'gridRow', attr: group.grid, html: this.params.html })
      if (group.card) {
        group.card.border = true
        if (!group.card.margin) group.card.margin = 'bottom-2'
        let sentence = `
          <c:card-header tag="h6" content="${this.params.attr.legend}" />
          <c:card-body padding="all-2 all-4-md">${this.params.html}</c:card-body>
        `
        if (!this.params.attr.legend) {
          sentence = `
            <c:card-body padding="all-2 all-4-md">${this.params.html}</c:card-body>
          `
        }
        const html = await this.component.buildSentence(sentence)
        this.params.html = await this.component.buildTag({ tag: 'card', attr: group.card, html })
      } else {
        group.legend.margin = group.legend.margin ?? 'start-3'
        const legend = this.params.attr.legend ? (await this.component.buildTag({ tag: 'heading', attr: group.legend, html: group._.legend })) : ''
        this.params.html = `${legend}\n${this.params.html}`
      }
      this.params.attr = omit(group._, ['legend', 'card'])
    }
  }
}

export default fieldset
