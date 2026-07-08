const FaviconsWebpackPlugin = require('favicons-webpack-plugin');

module.exports = new FaviconsWebpackPlugin({
  logo: './src/favicon_organizer.png',
  prefix: 'assets/favicons/',
  inject: true,
  favicons: {
    appName: 'organizer',
    icons: {
      favicons: true,
      appleIcon: true,
      android: true,
    },
  },
});
