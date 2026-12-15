/**
 * Plugin factory
 *
 * @param {string} pkgName - NPM package name
 * @returns {class}
 */
async function factory (pkgName) {
  const me = this

  /**
   * WaibuBootstrap class
   *
   * @class
   */
  class WaibuBootstrap extends this.app.baseClass.Base {
    constructor () {
      super(pkgName, me.app)
      this.config = {
        waibu: {
          prefix: 'bootstrap'
        },
        siteSetting: {
          toastAutohideDelayDur: '5s'
        },
        widget: {
          cardHeader: {
            padding: 'all-2 all-4-md y-3-md'
          },
          cardBody: {
            padding: 'all-2 all-4-md y-3-md'
          },
          cardFooter: {
            padding: 'all-2 all-4-md y-3-md'
          },
          fieldset: {
            margin: 'bottom:2 bottom:3-md bottom:4-lg'
          },
          formInput: {
            labelFloating: true
          },
          formLabel: {
            colon: true
          }
        }
      }
    }
  }

  return WaibuBootstrap
}

export default factory
