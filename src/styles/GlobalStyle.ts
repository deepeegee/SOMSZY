// src/styles/GlobalStyle.ts
import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }
  html, body, #root { height: 100%; }

  body {
    margin: 0;
    font-family: "Avenir, Space Grotesk", Helvetica, Arial, sans-serif;
    font-size: ${({ theme }) => theme.typography.base};
    color: ${({ theme }) => theme.colors.text};

    background:
      radial-gradient(1000px 600px at 18% 0%, ${({ theme }) => theme.colors.blueA10}, transparent 58%),
      radial-gradient(900px 520px at 88% 10%, ${({ theme }) => theme.colors.purpleA12}, transparent 62%),
      ${({ theme }) => theme.colors.bg};
  }

  a { color: inherit; }
  h1,h2,h3 { letter-spacing: 0.2px; }
`;
