import path from 'path'

export async function mask () {
  if (this.params.attr.noMask) return
  const style = 'top:0; left: 0; z-index:100; background-color:rgba(0,0,0,0.25); width:100%; height:100%; position:absolute;'
  let title = ''
  if (this.params.attr.titleDate) title += `<c:div text="color:light" margin="bottom:2" content="${this.params.attr.titleDate}" style="font-size:smaller" />`
  if (this.params.attr.title) title += `<c:heading text="color:light" type="${this.params.attr.titleType ?? '5'}" margin="all:0">${this.params.attr.title} ${this.params.attr.titleIconEnd ? `<c:icon name="${this.params.attr.titleIconEnd}" />` : ''}</c:heading>`
  const elClass = this.params.attr.elClass ? `class="${this.params.attr.elClass}"` : ''
  this.params.attr.titleAlignItems = this.params.attr.titleAlignItems ?? 'end'
  this.params.attr.titlePadding = this.params.attr.titlePadding ?? 'all:4'
  if (title !== '') title = `<c:div padding="${this.params.attr.titlePadding}" dim="width:100" style="background-color:rgba(0,0,0,0.5)">${title}</c:div>`
  const sentence = `<c:div rounded flex="align-items:${this.params.attr.titleAlignItems ?? 'end'}" style="${style}" ${elClass}>${title}</c:div>`
  this.params.html += await this.component.buildSentence(sentence)
}

export function extractOlv (src) {
  const { pascalCase } = this.app.lib.aneka
  const { fs } = this.app.lib
  const root = `${this.app.getPluginDataDir('dobo')}/attachment`
  const parts = src.replace('/db/attachment/', '').split('/').map(p => decodeURI(p))
  const model = pascalCase(parts.shift())
  const file = path.join(root, model, parts.join('/'))
  const contents = fs.readFileSync(file, 'utf-8').trim().split('\n').map(line => line.trim())
  return contents.map(line => {
    let [src, title, author, description] = line.split('|')
    src = src.split('?')[0].split('#')[0]
    return { src, title, author, description }
  })
}

async function handleOlv () {
  const { req } = this.component
  const olvs = extractOlv.call(this, this.params.attr.src)
  if (olvs.length > 1) {
    this.params.attr.title = req.t('multiVideos%s', olvs.length)
    this.params.html = await this.component.buildSentence('<c:div flex="justify-content:center align-items:center"><c:icon style="font-size:5rem" name="images" /></c:div>')
    return
  }
  this.params.attr.title = this.params.attr.title ?? olvs[0].title
  await handleIframe.call(this, olvs[0].src)
}

async function handleIframe (source) {
  const autoPlay = this.params.attr.autoPlay
  const noControls = this.params.attr.noControls
  const src = (source ?? this.params.attr.src) + `?autoplay=${autoPlay ? '1' : '0'}&controls=${noControls ? '0' : '1'}`
  const elClass = this.params.attr.elClass ? `class="${this.params.attr.elClass}"` : ''
  const attr = `allowfullscreen referrerpolicy="strict-origin-when-cross-origin" ${noControls ? '' : 'controls'} ` +
    `allow="accelerometer; ${autoPlay ? 'autoplay;' : ''} clipboard-write; encrypted-media; gyroscope; picture-in-picture" `
  this.params.html = `<iframe ${elClass} src="${src}" frameborder="0" ${attr} title="${this.params.attr.title}"></iframe>`
}

async function handleNative () {
  const { importPkg } = this.app.bajo
  const mime = await importPkg('waibu:mime')
  this.params.attr.mimeType = this.params.attr.mimeType ?? mime.getType(this.params.attr.src)
  const elClass = this.params.attr.elClass ? `class="${this.params.attr.elClass}"` : ''
  this.params.html = `<video ${elClass} ${this.params.attr.autoPlay ? 'autoplay' : ''} ${this.params.attr.noControls ? '' : 'controls'}>` +
    `<source src="${this.params.attr.src}" type="${this.params.attr.mimeType}">` +
    `${this.component.req.t('browserNotSupported')}</video>`
}

export async function buildVideo () {
  const { pick, last, omit } = this.app.lib._
  this.component.normalizeAttr(this.params, { tag: 'div' })
  this.params.attr.class.push('h-100')
  this.params.attr.ratio = this.params.attr.ratio ?? '16x9'
  if (!this.params.attr.linkOnly) this.params.attr.class.push(`ratio ratio-${this.params.attr.ratio}`)
  const ext = path.extname(this.params.attr.src).toLowerCase()
  if (ext === '.olv') {
    await handleOlv.call(this)
  } else if (this.params.attr.iframe) {
    await handleIframe.call(this)
  } else {
    await handleNative.call(this)
    this.params.attr.autoPlay = true
  }
  if (this.params.attr.popup) {
    this.params.attr.role = 'button'
    this.params.attr['@click'] = 'await click()'
    let title = ''
    if (this.params.attr.title || this.params.attr.popupTitle) title = `title=\\'${this.params.attr.popupTitle ?? this.params.attr.title}\\'`
    this.params.attr['x-data'] = `{ async click () {
      const id = wmpa.randomId()
      const body = '<c:modal fullscreen=md scroll size=lg id=' + id + '><c:video-popup ${title} ratio=\\'${this.params.attr.ratio}\\' ${ext === '.olv' ? 'iframe' : ''} ' +
        '${this.params.attr.autoPlay ? 'auto-play' : ''} src=\\'${this.params.attr.src}\\' mime-type=\\'${this.params.attr.mimeType}\\' ' +
        '/></c:modal>'
      return await wbs.openModal(id, body)
    }}`
  }
  if (this.params.attr.linkOnly) {
    this.params.tag = 'a'
    this.params.attr.href = '#'
    this.params.html = last(this.params.attr.src.split('?')[0].split('#')[0].split('/'))
    this.params.attr = omit(this.params.attr, ['linkOnly', 'responsive', 'thumbnail', 'elClass', 'ratio', 'holder', 'src'])
    return
  }
  if (this.params.attr.popup || this.params.attr.title) await mask.call(this)
  this.params.attr = pick(this.params.attr, ['class', 'style', 'id', '@click', 'x-data', 'role', 'x-show'])
}

async function video () {
  return class Video extends this.app.baseClass.MpaWidget {
    build = async () => {
      await buildVideo.call(this)
      delete this.params.attr.src
    }
  }
}

export default video
