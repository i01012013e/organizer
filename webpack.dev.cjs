const { default: merge } = require('webpack-merge');
const common = require('./webpack.common');

module.exports = merge(common, {
  mode: 'development',

  devtool: 'inline-source-map',

  devServer: {
    static: 'src',
  },

  plugins: [
    require('./webpack/plugins/plugin.html.cjs'),
    require('./webpack/plugins/plugin.css.cjs'),
    require('./webpack/plugins/plugin.favicon.cjs'),
  ],
});
