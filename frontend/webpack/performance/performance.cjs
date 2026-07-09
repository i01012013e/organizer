module.exports = {
  assetFilter: function (assetFilename) {
    return assetFilename.endsWith('.js') || assetFilename.endsWith('.css');
  },
};