import base from './base.js'

/**
 * @see https://prettier.io/docs/configuration
 * @type {import("prettier").Config}
 */
const config = {
  ...base,
  tabWidth: 4,
  useTabs: true,
}

export default config
