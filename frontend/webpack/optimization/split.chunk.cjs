module.exports = {
  runtimeChunk: 'single',

  splitChunks: {
    chunks: 'all',
    minSize: 20000,

    cacheGroups: {
      vendor: {
        test: /[\\/]node_modules[\\/]/,
        name: 'vendors',
        enforce: true,
      },

      common: {
        minChunks: 2,
        priority: -10,
        reuseExistingChunk: true,
        name: 'common-logic',
      },
    },
  },
};