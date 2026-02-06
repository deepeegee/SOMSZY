import styled from "styled-components";

type Tone = "soft" | "solid" | "outline";

export const Badge = styled.span<{ $tone?: Tone }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: ${({ theme }) => theme.radii.pill};
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.2px;

  ${({ theme, $tone = "soft" }) => {
    if ($tone === "solid") {
      return `
        background: ${theme.colors.brandMid};
        color: #fff;
        border: 1px solid ${theme.colors.brandMid};
      `;
    }
    if ($tone === "outline") {
      return `
        background: transparent;
        color: ${theme.colors.brandDark};
        border: 1px solid ${theme.colors.border};
      `;
    }
    return `
      background: ${theme.colors.brandBrightA10};
      color: ${theme.colors.brandDark};
      border: 1px solid ${theme.colors.brandBrightA45};
    `;
  }}
`;
