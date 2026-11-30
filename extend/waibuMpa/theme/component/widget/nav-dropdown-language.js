async function navDropdownLanguage () {
  return class NavDropdownLanguage extends this.app.baseClass.MpaWidget {
    static css = [
      ...super.css,
      'waibuExtra.virtual:/flag-icons/css/flag-icons.min.css'
    ]

    build = async () => {
      const { camelCase, cloneDeep, omit } = this.app.lib._
      const { supported } = this.app.bajo.config.intl
      const lang = this.component.req.lang ?? this.app.bajo.config.lang
      const attr = cloneDeep(this.params.attr)
      this.params.attr = omit(this.params.attr, ['text'])
      attr.dropdown = true
      attr.content = this.component.req.t(camelCase(`lang ${lang}`)).toUpperCase()
      if (!this.params.attr.noFlag) {
        let [main, flag] = lang.split('-')
        if (!flag) flag = main
        attr.content = `<span class="fi fi-${flag.toLowerCase()}"></span>`
      }
      const html = []
      for (const s of supported) {
        html.push(await this.component.buildTag({
          tag: 'dropdownItem',
          attr: { href: this.component.buildUrl({ params: { lang: s } }), active: lang === s },
          html: this.component.req.t(camelCase(`lang ${s}`))
        }))
      }
      this.params.noTag = true
      this.params.html = await this.component.buildTag({ tag: 'navItem', attr, html: html.join('\n') })
    }
  }
}

export default navDropdownLanguage
