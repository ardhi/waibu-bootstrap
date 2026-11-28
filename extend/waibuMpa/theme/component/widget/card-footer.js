import { handler } from './card-header.js'
const cls = 'card-footer'

async function cardFooter () {
  return class CardFooter extends this.app.baseClass.MpaWidget {
    constructor (options) {
      super(options)
      this.selector = '.' + cls
      this.params.attr.padding = this.params.attr.padding ?? 'all-2 all-4-md'
    }

    build = async () => {
      await handler.call(this, cls, this.params)
    }
  }
}

export default cardFooter
