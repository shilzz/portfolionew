import Head from "next/head";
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
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-W82HMF46KN"></script>
        <script>
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-W82HMF46KN');
        </script>
        <title>TechWanderer | AI enthusiast · Portfolio</title>
        <meta name="description" content="Modern portfolio site built with Next.js and React"/>
      </Head>
      <GlobalStyle />
      <Header />
      <About />
      <Experience />
      <Projects />
      <Contact />
    </>
  );
}