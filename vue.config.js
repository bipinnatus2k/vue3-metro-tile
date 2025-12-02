module.exports = {
  publicPath: process.env.NODE_ENV === 'production' ? '/vue-metro-tile/' : '/',
  lintOnSave: false,
  chainWebpack: config => {
    if (config.plugins.has('eslint')) {
      config.plugins.delete('eslint')
    }
    const rule = config.module.rule('svg')
    rule.uses.clear()
    rule.use('vue-svg-loader').loader('vue-svg-loader')
  }
}
