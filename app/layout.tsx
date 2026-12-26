import './globals.css';

export const metadata = {
  title: 'AI Accountability Court | এআই জবাবদিহি আদালত',
  description:
    'An interactive courtroom review of the AI updates of 26 December 2026 — India’s AI liability consultation, Illinois accountability laws, a Dutch court order on Meta AI glasses, agent reliability evidence and more, with sources. When AI acts, who is responsible?',
};
export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0d0f16' },
    { media: '(prefers-color-scheme: light)', color: '#f7f2e7' },
  ],
};

// Set theme before first paint so dark mode never flashes white.
const themeInit = `try{var t=localStorage.getItem('court-theme-v1-20261226');document.documentElement.dataset.theme=(t==='light'?'light':'dark');}catch(e){document.documentElement.dataset.theme='dark';}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
