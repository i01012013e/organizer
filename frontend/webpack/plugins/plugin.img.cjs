const ImageMinimizerPlugin = require('image-minimizer-webpack-plugin');

module.exports = new ImageMinimizerPlugin({
  minimizer: [
    {
      implementation: ImageMinimizerPlugin.imageminMinify,
      options: {
        plugins: [
          ['gifsicle', { interlaced: true }],
          ['svgo', { name: 'preset-default' }],
        ],
      },
    },
    {
      implementation: ImageMinimizerPlugin.sharpMinify,
      options: {
        encodeOptions: {
          jpeg: {
            lossless: true,
            quality: 50,
          },
          webp: {
            lossless: true,
            effort: 6,
          },
          avif: {
            lossless: true,
            effort: 6,
            quality: 50,
          },
          png: {
            quality: 50,
            palette: true,
          },
        },
      },
    },
  ],
});
