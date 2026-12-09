import { extractOlv } from './video.js'
import path from 'path'

async function videoPopup () {
  return class VideoPopup extends this.app.baseClass.MpaWidget {
    build = async () => {
      this.params.noTag = true
      const ext = path.extname(this.params.attr.src).toLowerCase()
      const sentence = []
      const dismissBtn = await this.component.buildTag({ tag: 'btnClose', attr: { dataBsDismiss: 'modal' } })
      if (ext === '.olv') {
        const olvs = extractOlv.call(this, this.params.attr.src)
        if (olvs.length === 1) {
          const title = olvs[0].title ?? this.params.attr.title ?? path.basename(this.params.attr.src.split('?')[0].split('#')[0])
          sentence.push(`<c:modal-header><c:heading type="5">${title}</c:heading>${dismissBtn}</c:modal-header>`)
          sentence.push(`<c:modal-body><c:video auto-play iframe ratio="${this.params.attr.ratio ?? ''}" `)
          sentence.push(`src="${olvs[0].src}" ${this.params.attr.autoPlay ? 'auto-play' : ''} /></c:modal-body>`)
        } else {
          sentence.push(`<c:div x-data="{ tab: '${olvs[0].src}', tabChange: val => {} }" x-init="$watch('tab', tabChange)">`)
          sentence.push('<c:modal-header padding="bottom-0"><c:nav type="tabs">')
          for (const i in olvs) {
            const title = olvs[i].title ?? path.basename(olvs[i].src.split('?')[0].split('#')[0])
            sentence.push(`<c:nav-item content="${title}" :class="{ 'active': tab === '${olvs[i].src}' }" @click="tab = '${olvs[i].src}'" />`)
          }
          sentence.push(`</c:nav>${dismissBtn}</c:modal-header><c:modal-body>`)
          for (const i in olvs) {
            sentence.push(`<c:video x-show="tab === '${olvs[i].src}'" ${this.params.attr.autoPlay ? 'auto-play' : ''} iframe ratio="${this.params.attr.ratio ?? ''}" src="${olvs[i].src}" />`)
          }
          sentence.push('</c:modal-body></c:div>')
        }
      } else {
        const title = this.params.attr.title ?? path.basename(this.params.attr.src.split('?')[0].split('#')[0])
        sentence.push(`<c:modal-header><c:heading type="5">${title}</c:heading>${dismissBtn}</c:modal-header>`)
        sentence.push(`<c:modal-body><c:video ratio="${this.params.attr.ratio ?? ''}" src="${this.params.attr.src}" ${this.params.attr.autoPlay ? 'auto-play' : ''} `)
        sentence.push(`${this.params.attr.mimeType ? `mime-type="${this.params.attr.mimeType}"` : ''} /></c:modal-body>`)
      }
      this.params.html = await this.component.buildSentence(sentence, undefined, { wrapped: true })
    }
  }
}

export default videoPopup
