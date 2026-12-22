import { breakpoints, widths, parseVariant } from './_lib.js'

const prefixes = ['x', 'y', 'all']

function gutter ({ key, params }) {
  const { isString } = this.app.lib._
  const { attrToArray } = this.app.waibu
  if (isString(params.attr.gutter)) {
    const items = attrToArray(params.attr.gutter)
    for (const item of items) {
      let [w, b] = item.split(':')
      if (!b) {
        b = w
        w = ''
      }
      if (!prefixes.includes(w)) break
      params.attr.class.push(parseVariant.call(this, { cls: `g${w === 'all' ? '' : w}`, value: b, values: widths, variants: breakpoints, prepend: true }))
    }
  }
}

export default gutter
