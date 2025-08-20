import Head from "next/head";
import Script from "next/script";
import Header from "../components/Header";
import About from "../components/About";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import GlobalStyle from "../styles/GlobalStyle";

export default function Home() {
  return (
    <>
      <Head>
        <title>TechWanderer | AI enthusiast · Portfolio</title>
        <meta name="description" content="Modern portfolio site built with Next.js and React"/>
      </Head>
      {/* Google tag (gtag.js) using Next.js Script to avoid SSR issues */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-W82HMF46KN"
        strategy="afterInteractive"
      />
      <Script id="gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-W82HMF46KN');
        `}
      </Script>
      <GlobalStyle />
      <Header />
      <About />
      <Experience />
      <Projects />
      <Contact />
    </>
  );
}