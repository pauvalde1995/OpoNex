module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // Només les icones de Tabler que es fan servir (abans entraven les ~6.000)
    plugins: ['./babel-plugin-tabler-icons'],
  };
};
