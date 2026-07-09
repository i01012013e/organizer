const path = require('node:path');

module.exports = {
  clean: true,
  path: path.resolve('public'),
  filename: 'js/[name].[contenthash:8].js',
};
