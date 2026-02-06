// src/components/FeatureTile.tsx
import styled from "styled-components";
import { Link } from "react-router-dom";
import { Badge } from "./Badge";

type Layout = "top" | "side";

const Tile = styled(Link)<{ $layout: Layout }>`
  text-decoration: none;
  position: relative;
  overflow: hidden;

  border-radius: ${({ theme }) => theme.radii.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadows.card};

  display: grid;
  height: 100%;

  /* Smaller footprints */
  min-height: ${({ $layout }) => ($layout === "side" ? "140px" : "240px")};
  grid-template-columns: ${({ $layout }) => ($layout === "side" ? "140px 1fr" : "1fr")};
  grid-template-rows: ${({ $layout }) => ($layout === "top" ? "110px 1fr" : "1fr")};

  transition: border-color 160ms ease, transform 160ms ease, box-shadow 160ms ease;

  /* Decorative shape: switch to blue tint */
  &::after {
    content: "";
    position: absolute;
    right: -70px;
    top: -70px;
    width: 180px;
    height: 180px;
    border-radius: 999px;
    background: ${({ theme }) => theme.colors.blueA06};
    pointer-events: none;
  }

  &:hover {
    border-color: ${({ theme }) => theme.colors.secondaryBlue};
    transform: translateY(-1px);
    box-shadow: 0 18px 36px rgba(16, 44, 29, 0.12);
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
    grid-template-rows: 110px 1fr;
    min-height: 240px;
  }
`;

const Media = styled.div<{ $img?: string }>`
  background: ${({ theme, $img }) =>
    $img
      ? `linear-gradient(90deg, rgba(255,255,255,0.55), rgba(255,255,255,0.18)), url(${$img})`
      : `linear-gradient(135deg, ${theme.colors.surfaceAlt}, ${theme.colors.blueA10})`};
  background-size: cover;
  background-position: center;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const SideMedia = styled(Media)`
  border-bottom: none;
  border-right: 1px solid ${({ theme }) => theme.colors.border};

  @media (max-width: 560px) {
    border-right: none;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  }
`;

const Content = styled.div`
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`;

const Eyebrow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
`;

const Title = styled.div`
  font-size: 15px;
  font-weight: 1000;
  color: ${({ theme }) => theme.colors.brandDark};
  line-height: 1.25;
`;

const Desc = styled.div`
  font-size: 12.5px;
  font-weight: 750;
  color: ${({ theme }) => theme.colors.muted};
  line-height: 1.55;

  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Footer = styled.div`
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: flex-end;
`;

const Cta = styled.div`
  font-size: 12px;
  font-weight: 1000;
  color: ${({ theme }) => theme.colors.secondaryBlue};
  white-space: nowrap;

  &::after {
    content: " →";
  }
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export default function FeatureTile(props: {
  to: string;
  layout?: Layout;
  imageUrl?: string;
  badge?: string;
  title: string;
  description?: string;
  tags?: string[];
  cta?: string;
}) {
  const layout = props.layout ?? "top";

  const MediaComp = layout === "side" ? SideMedia : Media;

  return (
    <Tile to={props.to} $layout={layout}>
      <MediaComp $img={props.imageUrl} />
      <Content>
        <Eyebrow>
          {props.badge ? <Badge>{props.badge}</Badge> : <span />}
          {props.tags?.length ? (
            <Tags>
              {props.tags.slice(0, 2).map((t) => (
                <Badge key={t} $tone="outline">
                  {t}
                </Badge>
              ))}
            </Tags>
          ) : null}
        </Eyebrow>

        <Title>{props.title}</Title>
        {props.description ? <Desc>{props.description}</Desc> : null}

        <Footer>
          <Cta>{props.cta ?? "Open"}</Cta>
        </Footer>
      </Content>
    </Tile>
  );
}
