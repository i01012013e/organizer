const TerserPlugin = require('terser-webpack-plugin');

module.exports = {
  minimize: true,
  minimizer: [
    new TerserPlugin({
      extractComments: true,
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true,
        },
        format: {
          comments: false,
        },
      },
    }),
  ],
};
