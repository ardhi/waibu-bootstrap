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
          _dark: {
            card: {
              border: true,
              shadow: false
            }
          },
          gridRow: {
            gutter: 'all:2 all:4-lg'
          },
          card: {
            border: 'width:0',
            shadow: true
          },
          cardHeader: {
            padding: 'all:2 all:4-md y:3-md'
          },
          cardBody: {
            padding: 'all:2 all:4-md'
          },
          cardFooter: {
            padding: 'all:2 all:4-md y:3-md'
          },
          fieldset: {
            gridGutter: 'all:2'
          },
          formInput: {
            labelFloating: true
          },
          formLabel: {
            colon: false
          }
        }
      }
    }
  }

  return WaibuBootstrap
}

export default factory
