const group = (label, items) => ({type: 'category', label, items});
export default {
  docs: [
    'intro/overview',
    group('Smith 使用指南', require('./publishing/guides.json').Smith.sections.map(
      ({label, items}) => items.length === 1 ? items[0] : group(label, items),
    )),
    group('软件指南', [
      'software/index',
      group('AFitBot App', ['software/app', ...['install','login','home','profile','devices','plan','history','analysis','settings','privacy'].map(id => `software/app/${id}`)]),
      group('AFitBot Vision', ['products/vision', ...['start','login','home','camera','prepare','courses','tracking','feedback','report','settings'].map(id => `software/vision/${id}`)]),
      'software/updates',
    ]),
    group('问题与支持', [
      'support/index', {type:'ref', id:'support/smith'}, 'support/app', 'support/vision', 'support/connection',
      'support/errors', 'support/service', 'support/contact',
    ]),
    group('下载中心', [{type:'link', label:'软件与手册', href:'/downloads'}, 'resources/releases', 'resources/editing-guide']),
    group('法律与政策', ['legal/privacy', 'legal/terms', 'legal/account-deletion']),
  ],
};
