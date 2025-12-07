// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

/** @type {import('@docusaurus/types').Config} */
import { themes as prismThemes } from 'prism-react-renderer';

const config = {
  title: 'Physical AI & Humanoid Robotics',
  tagline: 'A Comprehensive Guide to Embodied Intelligence and Humanoid Robot Design',
  favicon: 'img/logo.png',

  future: {
    v4: true,
  },

  // GitHub Pages URL
  url: 'https://ranabismah.github.io',

  // Base URL = repo name
  baseUrl: '/Hackathon-Spect-kit/',
  deploymentBranch: 'gh-pages',

  organizationName: 'ranabismah',
  projectName: 'Hackathon-Spect-kit',

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig: ({
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },

    navbar: {
      title: 'Physical AI & Humanoid Robotics',
      logo: {
        alt: 'Physical AI & Humanoid Robotics Logo',
        src: 'img/logo.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Book',
        },
        {
          to: '/login',
          label: 'Login',
          position: 'right',
        },
        {
          to: '/signup',
          label: 'Sign Up',
          position: 'right',
        },
        {
          href: 'https://github.com/ranabismah',
          label: 'GitHub',
          position: 'right',
        },
        {
          type: 'search',
          position: 'right',
        },
      ],
    },

    // ⭐⭐⭐ PREMIUM PROFESSIONAL FOOTER ⭐⭐⭐
    footer: {
      style: 'dark',
      links: [
        {
          title: 'About This Book',
          items: [
            {
              label: 'Introduction',
              to: '/docs/intro',
            },
            {
              label: 'Getting Started',
              to: '/docs/module1/introduction',
            },
          ],
        },
        {
          title: 'Quick Links',
          items: [
            {
              label: 'Home',
              to: '/',
            },
            {
              label: 'All Chapters',
              to: '/docs/intro',
            },
            {
              label: 'Search',
              to: '/search',
            },
          ],
        },
        {
          title: 'Connect With Me',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/ranabismah/Hackathon_Book_-Physical-AI-Humanoid-Robotics___',
            },
            {
              label: 'LinkedIn',
              href: 'https://www.linkedin.com/in/rana-bisma-qasim-537bab2bb',
            },
          ],
        },
      ],

      copyright: `
        <div style="text-align: center; padding-top: 10px;">
          <strong>© 2025 Rana-Bisma-Qasim</strong> — All Rights Reserved.
          <br/>
          Built with ❤️ to support learning & innovation in Physical AI & Humanoid Robotics.
        </div>
      `,
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  }),
};

export default config;
