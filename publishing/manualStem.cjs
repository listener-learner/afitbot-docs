const guides = require('./guides.json');
module.exports = function manualStem(name, lang) {
  const {model, version} = guides[name];
  return model
    ? `AFitBot-${name}-${model}-User-Manual-v${version}-${lang === 'en' ? 'EN' : 'ZH'}`
    : `AFitBot-${name}-${lang}`;
};
