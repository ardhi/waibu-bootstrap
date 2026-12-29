async function loader () {
  return class Loader extends this.app.baseClass.MpaWidget {
    constructor (options) {
      super(options)
      this.params.noTag = true
    }

    build = async () => {
      const { generateId } = this.app.lib.aneka
      const { req } = this.component
      const id = this.params.attr.id ?? generateId('alpha')
      const body = [
        `<c:modal id="${id}" no-header no-dismiss no-keyboard wrapper-background="color:transparent" wrapper-border="side:all width:0" wrapper-shadow="none">`,
        '<c:div flex="justify-content:center" text="color:light"><div>',
        '<c:div margin="bottom:4" flex="justify-content:center"><c:spinner></c:spinner></c:div>',
        `<c:div x-data x-html="$store.wmpa.loaderText" x-init="$store.wmpa.loaderText = '${req.t('loading')}'">`,
        '</div></c:modal>'
      ]
      this.params.html = await this.component.buildSentence(body)
    }
  }
}

export default loader
