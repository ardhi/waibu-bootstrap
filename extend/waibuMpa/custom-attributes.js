import { styles } from './theme/component/method/after-build-tag.js'
async function customAttributes () {
  const attrs = styles.map(item => item.key)
  attrs.push('octag', 'color', 'noDismiss', 'size', 'split', 'ordered',
    'dir', 'menu', 'divider', 'header', 'autoClose', 'offset', 'group', 'toggleAll',
    'showOnStart', 'autoPlay', 'fade', 'indicator', 'noNavigation', 'noTouch', 'alwaysOpen',
    'toggle', 'toggleAll', 'divider', 'header', 'menuOnly', 'menuTag', 'scroll', 'grid',
    'inline', 'reverse', 'datalist', 'unstyled', 'hover', 'horizontal', 'launch', 'icon',
    'noKeyboard', 'centered', 'noFade', 'expandable', 'fill', 'open', 'dismiss', 'iconEnd',
    'idLabel', 'side', 'col', 'break', 'order', 'gutter', 'dark', 'noBorder', 'noDivider',
    'tooltipPlacement', 'popoverPlacement', 'menuScroll', 'content', 'badge', 'noLabel',
    'description', 'wrapper', 'noWrapper', 'responsive', 'thumbnail', 'ohref', 'active',
    'ratio', 'osrc', 'popupSrc', 'noMask', 'titleIconEnd', 'titleIcon', 'noIconLink',
    'titleDate', 'titleAlignItems', 'titleType', 'mimeType', 'elClass', 'onList', 'activeText',
    'activeBackground')
  return attrs
}

export default customAttributes
