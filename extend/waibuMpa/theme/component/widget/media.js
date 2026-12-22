import { buildVideo } from './video.js'
import { buildImg } from './img.js'
import path from 'path'

async function media () {
  return class Media extends this.app.baseClass.MpaWidget {
    postProcess = async (src) => {
      const { importPkg } = this.app.bajo
      const mime = await importPkg('waibu:mime')
      src = src ?? this.params.attr.src
      const mimeType = mime.getType(src) ?? ''
      const ext = path.extname(src).toLowerCase()
      if (ext === '.olv' || mimeType.startsWith('video/')) return await buildVideo.call(this)
      if (mimeType.startsWith('image/')) return await buildImg.call(this)
      return 'invalid'
    }

    build = async () => {
      const { fetchUrl } = this.app.bajoExtra
      const { get } = this.app.lib._
      const { server } = this.app.waibu.config
      const src = (this.params.attr.src ?? '').split('?')[0].split('#')[0]
      const resp = await this.postProcess(src)
      if (resp !== 'invalid') return resp
      // can't detect media type, return not found image
      const apiKey = get(this.component, 'req.user.apiKey')
      if (src.startsWith('/db/')) {
        const url = `http://${server.host}:${server.port}${this.params.attr.src}`
        const opts = {
          headers: {},
          query: { meta: 'true' }
        }
        if (apiKey) opts.headers.Authorization = `Bearer ${apiKey}`
        const resp = await fetchUrl(url, opts)
        this.params.attr.src = resp.url ? decodeURI(resp.url) : this.params.attr.src.replaceAll('meta=true', '')
        const ret = await this.postProcess()
        if (ret === 'invalid') {
          const sentence = `<c:img responsive src="${this.params.attr.src}" t:alt="notFound%s%s|media|" />`
          this.params.html = await this.component.buildSentence(sentence)
        }
      }
    }
  }
}

export default media
