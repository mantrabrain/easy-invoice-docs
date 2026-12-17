import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const vitepressLastUpdatedComponent = path.resolve(
  __dirname,
  '../../node_modules/vitepress/dist/client/theme-default/components/VPDocFooterLastUpdated.vue'
)
const customLastUpdatedComponent = path.resolve(
  __dirname,
  './theme/components/VPDocFooterLastUpdated.vue'
)

const SITE = 'https://easy-invoice.matrixaddons.com/docs/'
const OG_IMAGE = SITE + 'og.jpg'

export default defineConfig({
  title: 'Easy Invoice Documentation',
  /*
   * The <title> tag is built from this, not from transformHead. VitePress
   * defaults it to ':title | Easy Invoice Documentation', 29 characters of
   * suffix that pushed 23 of the 48 titles past the point where Google cuts
   * them off mid-phrase.
   */
  titleTemplate: ':title | Easy Invoice',
  description:
    'Official documentation for the Easy Invoice WordPress plugin (Free + Pro) — invoices, quotes, payments, and the Pro feature catalog.',
  lang: 'en-US',

  /** Production: https://easy-invoice.matrixaddons.com/docs/ */
  base: '/docs/',

  head: [
    [
      'meta',
      {
        name: 'keywords',
        content:
          'Easy Invoice, WordPress, invoice plugin, billing, quotes, recurring invoices, Stripe, PayPal, MatrixAddons'
      }
    ],
    ['meta', { name: 'author', content: 'MatrixAddons' }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }],
    ['meta', { name: 'theme-color', content: '#059669' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/docs/logo.svg' }],
    ['link', { rel: 'manifest', href: '/docs/site.webmanifest' }],

    /*
     * Only the values that are the same on every page belong here. og:title,
     * og:description, og:url and the canonical are per-page, and are built in
     * transformHead below. og:url in particular used to be hard-coded to the
     * documentation home, so sharing any of the other 47 pages previewed as -
     * and linked to - the index instead of the page being shared.
     */
    ['meta', { property: 'og:site_name', content: 'Easy Invoice Documentation' }],
    ['meta', { property: 'og:locale', content: 'en_US' }],
    ['meta', { property: 'og:image', content: OG_IMAGE }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:image:alt', content: 'Easy Invoice for WordPress' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: OG_IMAGE }],

    [
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Easy Invoice Documentation',
        description:
          'Official documentation for the Easy Invoice WordPress plugin (Free + Pro).',
        url: 'https://easy-invoice.matrixaddons.com/docs/'
      })
    ]
  ],

  cleanUrls: true,

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Easy Invoice Docs',

    nav: [
      { text: 'Home', link: '/' },
      {
        text: 'Guide',
        items: [
          {
            text: 'Get started',
            items: [
              { text: 'Installation', link: '/installation' },
              { text: 'Quick start', link: '/quick-start' },
              { text: 'Your WordPress admin', link: '/admin-dashboard' },
              { text: 'Importing from other plugins', link: '/importing' }
            ]
          },
          {
            text: 'Run the office',
            items: [
              { text: 'Invoices', link: '/invoices' },
              { text: 'Quotes / estimates', link: '/quotes' },
              { text: 'Clients & portal', link: '/clients' },
              { text: 'Payments', link: '/payments' },
              { text: 'Recurring & subscriptions', link: '/recurring-invoices' }
            ]
          },
          {
            text: 'Configure',
            items: [
              { text: 'Settings reference (every field)', link: '/settings-reference' },
              { text: 'Payment gateways', link: '/payment-settings' },
              { text: 'Email & notifications', link: '/email-settings' },
              { text: 'Pro features overview', link: '/third-party-integrations' },
              { text: 'All Pro features', link: '/features' }
            ]
          },
          {
            text: 'Pro addons',
            items: [
              { text: 'Addons overview',                       link: '/addons/' },
              // Personal tier
              { text: 'Recurring Invoices & Subscriptions',    link: '/recurring-invoices' },
              { text: 'Partial Payments & Deposits',           link: '/addons/partial-payments' },
              { text: 'Client Portal',                         link: '/addons/client-portal' },
              { text: 'PDF Toolkit',                           link: '/addons/pdf-toolkit' },
              { text: 'Bulk Email & Export',                   link: '/addons/bulk-operations' },
              { text: 'Item Library',                          link: '/addons/item-library' },
              { text: 'Custom Invoice & Quote Templates',      link: '/addons/custom-templates' },
              { text: 'Additional Tax Lines',                  link: '/addons/additional-tax' },
              { text: 'Email Enhancements',                    link: '/addons/email-enhancements' },
              { text: 'Secure Links for Invoices & Quotes',    link: '/addons/secure-links' },
              { text: 'Privacy & GDPR Tools',                  link: '/addons/privacy-tools' },
              { text: 'Reports & Analytics',                   link: '/addons/reports' },
              { text: 'Quote Forms',                           link: '/addons/quote-forms' },
              { text: 'Quote E-Signatures',                    link: '/addons/quote-signatures' },
              { text: 'Payment Links & QR Codes',              link: '/addons/payment-links' },
              { text: 'Payment Fees & Card Surcharges',        link: '/addons/payment-fees' },
              // Professional tier
              { text: 'Time Tracking & Project Billing',       link: '/addons/time-tracking' },
              { text: 'Expense Tracking & Reimbursables',      link: '/addons/expense-tracking' },
              { text: 'Smart Reminders & Late Fees',           link: '/addons/smart-reminders' },
              { text: 'E-Invoicing (Factur-X / Peppol)',       link: '/addons/e-invoicing' },
              { text: 'WooCommerce Invoicing',                 link: '/addons/woocommerce' },
              { text: 'Retainers & Prepayments',               link: '/addons/retainers' },
              { text: 'Client Language',                       link: '/addons/client-language' },
              // Agency tier
              { text: 'White-Label & Brand Override',          link: '/addons/white-label' },
              { text: 'Team Members & Audit Log',              link: '/addons/team-roles' },
              { text: 'Webhooks & Zapier Bridge',              link: '/addons/webhooks' },
              { text: 'Accounting Sync (QBO / Xero / FreshBooks)', link: '/addons/accounting-sync' }
            ]
          }
        ]
      },
      {
        text: 'Reference',
        items: [
          { text: 'Shortcodes', link: '/shortcodes' },
          { text: 'Hooks & filters', link: '/hooks-filters' },
          { text: 'REST API, AJAX & webhooks', link: '/api-reference' }
        ]
      },
      {
        text: 'Help',
        items: [
          { text: 'FAQs', link: '/faqs' },
          { text: 'Troubleshooting', link: '/troubleshooting' },
          { text: 'Changelog', link: '/changelog' },
          { text: 'Support', link: '/support' }
        ]
      },
      {
        text: 'Easy Invoice Pro',
        link: 'https://matrixaddons.com/plugins/easy-invoice/',
        target: '_blank',
        rel: 'noopener'
      }
    ],

    sidebar: [
      {
        text: 'Get started',
        collapsed: false,
        items: [
          { text: 'Home', link: '/' },
          { text: 'Installation', link: '/installation' },
          { text: 'Quick start (setup wizard)', link: '/quick-start' },
          { text: 'Your WordPress admin', link: '/admin-dashboard' },
          { text: 'Importing from other plugins', link: '/importing' }
        ]
      },
      {
        text: 'Run the office',
        collapsed: false,
        items: [
          { text: 'Invoices', link: '/invoices' },
          { text: 'Quotes / estimates', link: '/quotes' },
          { text: 'Clients & portal', link: '/clients' },
          { text: 'Payments', link: '/payments' },
          { text: 'Recurring & subscriptions', link: '/recurring-invoices' }
        ]
      },
      {
        text: 'Configure',
        collapsed: false,
        items: [
          { text: 'Settings reference (every field)', link: '/settings-reference' },
          { text: 'Payment gateways', link: '/payment-settings' },
          { text: 'Email & notifications', link: '/email-settings' },
          { text: 'Pro features overview', link: '/third-party-integrations' },
          { text: 'All Pro features', link: '/features' }
        ]
      },
      // Full addon catalog grouped by license tier — every doc gets a
      // sidebar entry so the active-page highlight works on any addon
      // page. Three sub-groups keep the list scannable.
      {
        text: 'Pro addons — Personal tier',
        collapsed: false,
        items: [
          { text: 'Addons overview',                       link: '/addons/' },
          { text: 'Recurring Invoices & Subscriptions',    link: '/recurring-invoices' },
          { text: 'Partial Payments & Deposits',           link: '/addons/partial-payments' },
          { text: 'Client Portal',                         link: '/addons/client-portal' },
          { text: 'PDF Toolkit',                           link: '/addons/pdf-toolkit' },
          { text: 'Bulk Email & Export',                   link: '/addons/bulk-operations' },
          { text: 'Item Library',                          link: '/addons/item-library' },
          { text: 'Custom Invoice & Quote Templates',      link: '/addons/custom-templates' },
          { text: 'Additional Tax Lines',                  link: '/addons/additional-tax' },
          { text: 'Email Enhancements',                    link: '/addons/email-enhancements' },
          { text: 'Secure Links for Invoices & Quotes',    link: '/addons/secure-links' },
          { text: 'Privacy & GDPR Tools',                  link: '/addons/privacy-tools' },
          { text: 'Reports & Analytics',                   link: '/addons/reports' },
          { text: 'Quote Forms',                           link: '/addons/quote-forms' },
          { text: 'Quote E-Signatures',                    link: '/addons/quote-signatures' },
          { text: 'Payment Links & QR Codes',              link: '/addons/payment-links' },
          { text: 'Payment Fees & Card Surcharges',        link: '/addons/payment-fees' }
        ]
      },
      {
        text: 'Pro addons — Professional tier',
        collapsed: false,
        items: [
          { text: 'Time Tracking & Project Billing',       link: '/addons/time-tracking' },
          { text: 'Expense Tracking & Reimbursables',      link: '/addons/expense-tracking' },
          { text: 'Smart Reminders & Late Fees',           link: '/addons/smart-reminders' },
          { text: 'E-Invoicing (Factur-X / Peppol)',       link: '/addons/e-invoicing' },
          { text: 'WooCommerce Invoicing',                 link: '/addons/woocommerce' },
          { text: 'Retainers & Prepayments',               link: '/addons/retainers' },
          { text: 'Client Language',                       link: '/addons/client-language' }
        ]
      },
      {
        text: 'Pro addons — Agency tier',
        collapsed: false,
        items: [
          { text: 'White-Label & Brand Override',          link: '/addons/white-label' },
          { text: 'Team Members & Audit Log',              link: '/addons/team-roles' },
          { text: 'Webhooks & Zapier Bridge',              link: '/addons/webhooks' },
          { text: 'Accounting Sync (QBO / Xero / FreshBooks)', link: '/addons/accounting-sync' }
        ]
      },
      {
        text: 'Reference',
        collapsed: false,
        items: [
          { text: 'Shortcodes', link: '/shortcodes' },
          { text: 'Hooks & filters', link: '/hooks-filters' },
          { text: 'REST API, AJAX & webhooks', link: '/api-reference' }
        ]
      },
      {
        text: 'Help',
        collapsed: false,
        items: [
          { text: 'FAQs', link: '/faqs' },
          { text: 'Troubleshooting', link: '/troubleshooting' },
          { text: 'Changelog', link: '/changelog' },
          { text: 'Support', link: '/support' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/mantrabrain/easy-invoice-docs' }
    ],

    footer: {
      message:
        '© MatrixAddons · GPLv2+ · <a href="https://matrixaddons.com/plugins/easy-invoice/" target="_blank" rel="noopener"><strong>Easy Invoice Pro</strong> — pricing</a>',
      copyright: `Copyright © ${new Date().getFullYear()} MatrixAddons`
    },

    editLink: {
      pattern:
        'https://github.com/mantrabrain/easy-invoice-docs/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    },

    lastUpdated: {
      text: 'Last updated'
    },

    search: { provider: 'local' },

    outline: { level: [2, 3], label: 'On this page' },

    docFooter: { prev: 'Previous', next: 'Next' },

    markdownSource: {
      pattern:
        'https://raw.githubusercontent.com/mantrabrain/easy-invoice-docs/main/docs/:path'
    }
  },

  markdown: {
    lineNumbers: false,
    theme: { light: 'github-light', dark: 'github-dark' }
  },

  vite: {
    define: { __VUE_OPTIONS_API__: false },
    server: { host: true },
    build: { minify: 'esbuild', chunkSizeWarningLimit: 1000 },
    optimizeDeps: { exclude: ['vitepress'] },
    resolve: {
      alias: {
        [vitepressLastUpdatedComponent]: customLastUpdatedComponent
      }
    }
  },

  ignoreDeadLinks: true,

  sitemap: { hostname: 'https://easy-invoice.matrixaddons.com/docs/' },

  transformHead: ({ pageData }) => {
    const description =
      pageData.frontmatter?.description ||
      'Official documentation for the Easy Invoice WordPress plugin (Free + Pro).'
    /*
     * The suffix used to be ' | Easy Invoice Documentation' - 29 characters
     * spent on every page, which pushed 23 of the 48 titles past the point
     * where Google cuts them off. Shortening it to ' | Easy Invoice' fixed 18
     * of those without touching a single page's own title.
     */
    const title = pageData.title
      ? `${pageData.title} | Easy Invoice`
      : 'Easy Invoice Documentation'
    const slug = pageData.relativePath.replace(/\.md$/, '').replace(/(^|\/)index$/, '')
    const canonical = slug ? `${SITE}${slug}` : SITE
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: pageData.title || 'Easy Invoice Documentation',
      description,
      url: canonical,
      inLanguage: 'en-US',
      image: OG_IMAGE,
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
      author: { '@type': 'Organization', name: 'MatrixAddons', url: 'https://matrixaddons.com/' },
      publisher: { '@type': 'Organization', name: 'MatrixAddons', url: 'https://matrixaddons.com/' },
      isPartOf: { '@type': 'WebSite', name: 'Easy Invoice Documentation', url: SITE },
      about: {
        '@type': 'SoftwareApplication',
        name: 'Easy Invoice',
        url: 'https://matrixaddons.com/plugins/easy-invoice/',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'WordPress'
      }
    }
    return [
      ['meta', { name: 'description', content: description }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:type', content: 'article' }],
      ['meta', { property: 'og:url', content: canonical }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
      ['link', { rel: 'canonical', href: canonical }],
      ['script', { type: 'application/ld+json' }, JSON.stringify(schema)]
    ]
  }
})
