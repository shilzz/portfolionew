import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  :root {
    --bg: #0b0f16;
    --bg-elev: #111827;
    --text: #e5e7eb;
    --muted: #9ca3af;
    --accent1: #8b5cf6; /* violet */
    --accent2: #06b6d4; /* cyan */
    --accent3: #f59e0b; /* amber */
    --card: #0f172a;
  }
  body {
    margin: 0;
    font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif;
    background: radial-gradient(1200px 800px at 10% -10%, rgba(139,92,246,0.15), transparent),
                radial-gradient(1000px 800px at 90% 10%, rgba(6,182,212,0.15), transparent),
                radial-gradient(800px 600px at 50% 120%, rgba(245,158,11,0.12), transparent),
                var(--bg);
    color: var(--text);
    line-height: 1.7;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
  a { color: inherit; text-decoration: none; }
`;

export default GlobalStyle;