import '../styles/globals.css';
import { ThemeProvider } from 'next-themes';
import { IBM_Plex_Mono } from '@next/font/google';

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-ibm-plex-mono',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

function MyApp({ Component, pageProps }) {
  return (
    <ThemeProvider enableSystem={true} attribute="class">
      <div className={`${ibmPlexMono.variable} font-mono min-h-screen antialiased`}>
        <Component {...pageProps} />
      </div>
    </ThemeProvider>
  );
}

export default MyApp;
