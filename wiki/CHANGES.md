# Changes

## 2026-12-12

- [2.20.4] Bug fix in `fieldset` widget
- [2.20.4] Bug fix in `form` widget

## 2026-12-11

- [2.20.3] Bug fix in `fieldset` widget

## 2026-12-09

- [2.20.2] Bug fix in `video-popup` widget

## 2026-12-08

- [2.20.1] Bug fix in many widgets

## 2026-12-02

- [2.20.0] Add support for setting widget attributes default value via config
- [2.20.0] Add `custom-attributes` registration entry
- [2.20.0] Refactor `video.js` & `img.js`
- [2.20.0] Add new `video-popup` & `img-popup` widgets

## 2026-11-30

- [2.19.0] `<c:nav-dropdown-language />` now by default displays its flag
- [2.19.0] Bug fix in `<c:video />` widget
- [2.19.0] Bug fix in `display` attributes

## 2026-11-29

- [2.18.1] Minor updates on `list`, `card-header`, `fieldset` & `form` widgets
- [2.18.0] Update `card*` widgets to have default attributes
- [2.18.0] Update `fieldset` widgets to have default attributes
- [2.18.0] Update `grid-row` widgets to have default attributes
- [2.18.0] Bug fix in `form-plaintext` widget
- [2.18.0] Add behaviour for `table` widget responsive handling through custom code in `wbs.js`

## 2026-11-28

- [2.17.0] Update on default layouts

## 2026-11-26

- [2.16.0] Add `menu-stretch` support for `dropdown` widget

## 2026-11-22

- [2.15.0] `video` widget can now have title & mask
- [2.15.0] `img` widget can now have title & mask
- [2.15.0] Bug fix in `form-plaintext` widget

## 2026-11-20

- [2.14.0] Add `media` widget
- [2.14.0] Refactor `video` widget to support new media handling
- [2.14.0] Refactor `img` widget to support new media handling

## 2026-11-16

- [2.13.1] Bug fix in `video` widget

## 2026-11-16

- [2.12.8] Bug fix in `navItem` widget
- [2.12.8] Bug fix in `navbar` widget
- [2.12.8] Bug fix in `navbar` widget
- [2.13.0] Bug fix in `img` widget
- [2.13.0] Add `video` widget

## 2026-11-15

- [2.12.6] Bug fix in `carousel` widget
- [2.12.6] Bug fix in `form-select-ext` widget
- [2.12.6] Bug fix in `img` widget
- [2.12.6] Bug fix in `nav` widget
- [2.12.7] Revert bug fix in `nav` widget

## 2026-11-02

- [2.12.5] Bug fix in `dropdown.js`
- [2.12.5] Bug fix in `table.js`
- [2.12.5] Bug fix in `form-check-toggle.js`

## 2026-10-19

- [2.12.4] Bug fix in `_lib.js`
- [2.12.4] Bug fix in `form-input.js`

## 2026-06-11

- [2.12.3] Bug fix in `form-select-ext` widget

## 2026-06-05

- [2.12.2] Bug fix in `form-input` widget
- [2.12.2] Bug fix in `toast` widget

## 2026-06-03

- [2.12.1] Bug fix in `_lib.getInputAttr()`
- [2.12.1] Bug fix in `form-input` widget

## 2026-06-01

- [2.11.0] Remove `params` on all widget since it already there through `this.params`
- [2.11.0] Add feature to add addons on all form inputs through schema
- [2.12.0] Tranform `form-plaintext` html as href addon if it contains link information

## 2026-05-25

- [2.10.0] Bug fix in `_lib.js`
- [2.10.0] Add dimmed background for `form-plaintext` widget
- [2.10.0] Auto detect theme & iconset

## 2026-05-22

- [2.9.2] Bug fix in `drawer` widget

## 2026-05-16

- [2.9.1] Bug fix in `form-select-ext` widget
- [2.9.1] Bug fix in `util.getInputAttr` helper

## 2026-05-11

- [2.9.0] Updates to match `dobo@2.23.0` specs
- [2.9.0] Bug fix in `theme.js`
- [2.9.0] Auto link for widget bound to database with refs

## 2026-05-03

- [2.8.2] Bug fix in `form-plaintext` widgets

## 2026-04-25

- [2.8.0] Change options to format value using the new key set by dobo
- [2.8.0] Use `generateId('alpha')` to make sure all generated id in widget doesn;t start with number

## 2026-04-18

- [2.7.2] Bug fix in `getInputAttr()` of `_lib.js`


## 2026-04-17

- [2.7.1] Bug fix in `getInputAttr()`
- [2.7.1] Bug fix in `FormPlaintext` widget

## 2026-04-13

- [2.7.0] Rewrite `getInputAttr()` to not dependent to any template data, rather only depend on attributes

## 2026-04-11

- [2.6.5] Bug fix in `form-select-ext` widget
- [2.6.5] Bug fix in `container` widget
- [2.6.5] Bug fix in `getInputAttr()`
- [2.6.5] Bug fix in `parseVariant()`
- [2.6.5] Bug fix in `parseSimple()`

## 2026-04-07

- [2.6.4] Bug fix on widget `form-select-ext`
- [2.6.4] Bug fix on `buildFormSelect()`

## 2026-04-01

- [2.6.3] Bug fix on widget `form-datetime`

## 2026-03-07

- [2.6.2] Bug fix on widget `app-launcher-trigger`

## 2026-03-06

- [2.6.1] Bug fix on `wbs.js`

## 2026-02-20

- [2.6.0] Change `getInputAttr()` to async function
- [2.6.0] Update to support a function handler as `prop.values`
- [2.6.0] Add button to admin area in `Drawer` if user is an admin

## 2026-02-18

- [2.4.0] Update attribute functions from `waibu`
- [2.4.0] Bug fix on `FormSelectExt` 's static css
- [2.4.0] Bug fix on `FormSelectCountry` 's static css
- [2.5.0] Remove `FormSelectCountry` alltogther
- [2.5.0] Bug fix on `FormSelectExt`'s options
- [2.5.0] In read only mode, auto detect value from model's values

## 2026-02-15

- [2.3.0] Add capability to use custom tag on `select`
- [2.3.0] Now you can hide caret on `<c:form-select-ext />` with `no-caret` attribute
- [2.3.0] Add `value-store="name:key"` to read/write value to Alpine's store

## 2026-02-11

- [2.2.3] Bug fix on widget attribute `rounded`
- [2.2.3] Bug fix on widget `<c:nav-item />`

## 2026-02-09

- [2.2.0] Start using simplified `webAppCtx`
- [2.2.1] Bug fix on `sidebar` widget
- [2.2.2] Bug fix on `sidebar` widget

## 2026-02-04

- [2.1.8] Bug fix on `<c:nav-dropdown-setting>`

## 2026-02-03

- [2.1.7] Bug fix on menu direction
- [2.1.7] Bug fix on `dropdown` widget

## 2026-01-18

- [2.1.5] Darkmode handling
- [2.1.5] Put border around fieldset if its type is a card
- [2.1.6] Remove `getOrCreateInstance()` on `wbs.appLauncher()`

## 2026-01-17

- [2.1.3] Sidebar buttons in inactive state should be transparent
- [2.1.4] Add capability to set custom theme & iconset through headers

## 2026-01-13

- [2.1.1] Bug fix on waibuMpa's widgeting system

## 2025-12-31

- [2.1.0] Ported to match `bajo@2.2.x` specs
- [2.1.0] Upgrade to `bootstrap@5.3.8`
