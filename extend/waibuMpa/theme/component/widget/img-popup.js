import path from 'path'

async function imgPopup () {
  return class ImgPopup extends this.app.baseClass.MpaWidget {
    build = async () => {
      this.params.noTag = true
      const sentence = []
      const dismissBtn = await this.component.buildTag({ tag: 'btnClose', attr: { dataBsDismiss: 'modal' } })
      const title = this.params.attr.title ?? path.basename(this.params.attr.src.split('?')[0].split('#')[0])
      sentence.push(`<c:modal-header><c:heading type="5">${title}</c:heading>${dismissBtn}</c:modal-header>`)
      sentence.push(`<c:modal-body><c:img ${this.params.attr.ratio ? `ratio="${this.params.attr.ratio}"` : ''} `)
      sentence.push(`${this.params.attr.responsive ? 'responsive' : ''} src="${this.params.attr.src}" alt="${title}" `)
      sentence.push('/></c:modal-body>')
      this.params.html = await this.component.buildSentence(sentence, undefined, { wrapped: true })
    }
  }
}

export default imgPopup
