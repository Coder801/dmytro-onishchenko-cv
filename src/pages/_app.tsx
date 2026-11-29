// Static (non-variable) font files: Chromium embeds variable fonts into PDFs as
// Type 3 glyphs without word spacing, so ATS parsers read headings as one word
// ("SeniorSoftwareEngineer"). Static fonts are embedded as TrueType with spaces.
import "@fontsource/oswald/300.css";
import "@fontsource/oswald/400.css";
import "@fontsource/oswald/500.css";
import "@fontsource/oswald/700.css";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import "@/styles/base.scss";
import "@/styles/typography.scss";
import "@/translate/i18n";

import type { AppProps } from "next/app";
import Head from "next/head";
import { appWithTranslation } from "next-i18next";
import { useEffect } from "react";
import { Provider } from "react-redux";

import { BuildVersion } from "@/components/BuildVersion";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { AppProvider } from "@/context/AppContext";
import { store } from "@/store";

function MyApp({ Component, pageProps, router }: AppProps) {
  const pdfMode = router.query.pdf;

  // The PDF service opens the page with ?pdf=a4 for the paginated full CV;
  // base.scss gives that mode A4 page margins.
  useEffect(() => {
    const root = document.documentElement;
    if (pdfMode === "a4") {
      root.dataset.pdf = "a4";
    } else {
      delete root.dataset.pdf;
    }
  }, [pdfMode]);

  return (
    <>
      <GoogleAnalytics />
      <Provider store={store}>
        <Head>
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta
            name="version"
            content={`${process.env.APP_VERSION}-${process.env.GIT_HASH}`}
          />
          <link rel="icon" href="/favicon/favicon.ico" sizes="any" />
          <link
            rel="icon"
            type="image/png"
            sizes="32x32"
            href="/favicon/favicon-32x32.png"
          />
          <link
            rel="icon"
            type="image/png"
            sizes="16x16"
            href="/favicon/favicon-16x16.png"
          />
          <link
            rel="apple-touch-icon"
            sizes="180x180"
            href="/favicon/apple-touch-icon.png"
          />
        </Head>
        <AppProvider>
          <Component {...pageProps} />
        </AppProvider>
        <BuildVersion />
      </Provider>
    </>
  );
}

export default appWithTranslation(MyApp);
