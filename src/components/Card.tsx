import styled, { css } from "styled-components";
import { Link } from "react-router-dom";

type Variant = "surface" | "alt" | "tint";

const bgFor = (v: Variant, theme: any) => {
  if (v === "alt") return theme.colors.surfaceAlt;
  if (v === "tint")
    return `linear-gradient(90deg, ${theme.colors.brandBrightA10}, ${theme.colors.surface})`;
  return theme.colors.surface;
};

const base = css<{ $variant?: Variant; $pad?: "sm" | "md" | "lg" }>`
  background: ${({ theme, $variant = "surface" }) => bgFor($variant, theme)};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.card};
  box-shadow: ${({ theme }) => theme.shadows.card};

  padding: ${({ $pad }) => {
    if ($pad === "sm") return "12px";
    if ($pad === "lg") return "22px";
    return "16px";
  }};
`;

export const Card = styled.div<{ $variant?: Variant; $pad?: "sm" | "md" | "lg" }>`
  ${base}
`;

export const CardLink = styled(Link)<{ $variant?: Variant; $pad?: "sm" | "md" | "lg" }>`
  ${base}
  text-decoration: none;
  display: block;
  transition: border-color 160ms ease, transform 160ms ease, box-shadow 160ms ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.brandMid};
    transform: translateY(-1px);
    box-shadow: 0 18px 36px rgba(16, 44, 29, 0.12);
  }
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
`;

export const CardTitle = styled.h3`
  margin: 0;
  font-size: 15px;
  font-weight: 1000;
  color: ${({ theme }) => theme.colors.brandDark};
`;

export const CardSub = styled.div`
  margin-top: 6px;
  font-size: 13px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.muted};
  line-height: 1.5;
`;

export const CardBody = styled.div`
  margin-top: 12px;
`;

export const CardFooter = styled.div`
  margin-top: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;
