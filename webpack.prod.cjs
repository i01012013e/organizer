const { default: merge } = require('webpack-merge');
const common = require('./webpack.common');

module.exports = merge(common, {
  mode: 'production',

  plugins: [
    require('./webpack/plugins/plugin.html.cjs'),
    require('./webpack/plugins/plugin.css.cjs'),
    require('./webpack/plugins/plugin.img.cjs'),
    require('./webpack/plugins/plugin.copy.cjs'),
    require('./webpack/plugins/plugin.favicon.cjs'),
  ],

  optimization: {
    ...require('./webpack/optimization/split.chunk.cjs'),
    ...require('./webpack/optimization/terser.clean.code.cjs'),
  },
});
