function label ({ key, params }) {
  const { isString } = this.app.lib._
  if (isString(params.attr.themeMode)) params.attr['data-bs-theme'] = params.attr.themeMode
}

export default label
