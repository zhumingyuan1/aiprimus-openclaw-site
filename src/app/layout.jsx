/* eslint-env node */
import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'

export const metadata = {
  metadataBase: new URL('https://aiprimus.example.com'),
  title: {
    default: 'AIprimus 学院 - OpenClaw 中文教程',
    template: '%s - AIprimus 学院'
  },
  description: 'AIprimus 学院是一个全面的 OpenClaw 中文教程网站，帮助你从零开始掌握 OpenClaw AI 助手框架。包含 25+ 篇教程，覆盖安装部署、多渠道接入、进阶配置和实战案例。',
  applicationName: 'AIprimus 学院',
  generator: 'Next.js',
  appleWebApp: {
    title: 'AIprimus 学院'
  },
  keywords: [
    'OpenClaw', 'AI助手', '教程', 'AI Agent', '个人助手', '自托管',
    'WhatsApp', 'Telegram', 'Discord', '飞书', '钉钉', 'QQ',
    'AI框架', '开源', '中文教程', 'Self-hosted AI'
  ],
  authors: [{ name: 'AIprimus' }],
  creator: 'AIprimus',
  publisher: 'AIprimus',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://aiprimus.example.com',
    siteName: 'AIprimus 学院',
    title: 'AIprimus 学院 - OpenClaw 中文教程',
    description: '从零开始掌握 OpenClaw AI 助手框架。25+ 篇中文教程，覆盖安装部署、多渠道接入、进阶配置、实战案例。',
    images: [
      {
        url: 'https://aiprimus.example.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'AIprimus 学院 - 从零开始掌握 OpenClaw AI 助手框架',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AIprimus 学院 - OpenClaw 中文教程',
    description: '从零开始掌握 OpenClaw AI 助手框架。25+ 篇中文教程，覆盖安装部署、多渠道接入、进阶配置、实战案例。',
    images: ['https://aiprimus.example.com/og-image.png'],
  },
  alternates: {
    canonical: 'https://aiprimus.example.com',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default async function RootLayout({ children }) {
  const navbar = (
    <Navbar
      logo={
        <span style={{ fontWeight: 'bold', fontSize: '1.2em' }}>
          🦞 AIprimus 学院
        </span>
      }
      projectLink="https://github.com/openclaw/openclaw"
    >
      <a
        href="/docs/cases/luxury-trade"
        style={{
          fontSize: '0.875rem',
          fontWeight: 600,
          color: '#ea580c',
          textDecoration: 'none',
          padding: '4px 12px',
          borderRadius: '6px',
          border: '1.5px solid #ea580c',
          transition: 'all 0.2s',
          whiteSpace: 'nowrap',
        }}
      >
        🔥 典型案例
      </a>
    </Navbar>
  )
  const pageMap = await getPageMap()
  return (
    <html lang="zh" dir="ltr" suppressHydrationWarning>
      <Head faviconGlyph="🦞" />
      <body>
        <Layout
          navbar={navbar}
          footer={
            <Footer>
              <div style={{ textAlign: 'center' }}>
                <div style={{ marginBottom: '12px' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '6px 16px',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      color: '#1677ff',
                      textDecoration: 'none',
                      border: '1.5px solid #1677ff',
                      borderRadius: '6px',
                    }}
                  >
                    📌 微信客服：sxybox666
                  </span>
                </div>
                © {new Date().getFullYear()} AIprimus 学院. 基于{' '}
                <a href="https://nextra.site" target="_blank" rel="noopener noreferrer">
                  Nextra
                </a>{' '}
                构建。内容来源参考 OpenClaw101.club。
              </div>
            </Footer>
          }
          editLink="在 GitHub 上编辑此页"
          docsRepositoryBase="https://github.com/openclaw/openclaw/blob/main"
          sidebar={{ defaultMenuCollapseLevel: 1 }}
          pageMap={pageMap}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
