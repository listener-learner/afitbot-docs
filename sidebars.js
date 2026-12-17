// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: [
    {
      type: 'category',
      label: '概览',
      link: {type: 'doc', id: 'intro/overview'},
      items: ['intro/overview'],
    },
    {
      type: 'category',
      label: '产品',
      link: {type: 'doc', id: 'products/smith'},
      items: [
        'products/smith',
        'products/mate',
        'products/vision',
      ],
    },
    {
      type: 'category',
      label: '关于沸宝',
      link: {type: 'doc', id: 'company/about'},
      items: ['company/about'],
    },
    {
      type: 'category',
      label: '支持与下载',
      link: {type: 'doc', id: 'support/index'},
      items: ['support/index'],
    },
    {
      type: 'category',
      label: '法律与政策',
      items: [
        'legal/privacy',
        'legal/terms',
        'legal/account-deletion',
      ],
    },
  ],
};

export default sidebars;
