const path = require('node:path');

module.exports = {
  entry: './src/index.js',

  output: require('./webpack/output/output.cjs'),

  resolve: {
    alias: {
      '@*': path.resolve(__dirname, 'src/*'),
    },
  },

  module: {
    rules: [
      require('./webpack/loaders/loader.js.cjs'),
      require('./webpack/loaders/loader.css.cjs'),
      require('./webpack/loaders/loader.scss.cjs'),
      require('./webpack/loaders/loader.img.cjs'),
      require('./webpack/loaders/loader.font.cjs'),
    ],
  },
};
