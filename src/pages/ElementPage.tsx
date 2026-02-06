// src/pages/ElementPage.tsx
import styled from "styled-components";
import { Link, useParams } from "react-router-dom";
import Hero from "../components/Hero";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { getElement, getSystemsForElement } from "../data/somsData";
import { Card } from "../components/Card";
import { Badge } from "../components/Badge";
import SectionHeader from "../components/SectionHeader";
import FeatureTile from "../components/FeatureTile";

const Container = styled.div`
  width: min(${({ theme }) => theme.layout.container}, calc(100% - 32px));
  margin: 0 auto;
  padding: 0 0 38px;
`;

const Shell = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  gap: 16px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin: 6px 0 14px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

const StatValue = styled.div`
  font-size: 18px;
  font-weight: 1000;
  color: ${({ theme }) => theme.colors.brandDark};
`;

const StatLabel = styled.div`
  margin-top: 6px;
  font-size: 13px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.muted};
`;

const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;
const Banner = styled.div<{ $img?: string }>`
  border-radius: ${({ theme }) => theme.radii.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.card};

  height: 140px; /* adjust: 120–180 usually works */
  margin: 6px 0 14px;

  background: ${({ theme, $img }) =>
    $img
      ? `
        linear-gradient(90deg,
          rgba(0,0,0,0.12),
          rgba(0,0,0,0.08) 55%,
          rgba(0,0,0,0.02)
        ),
        url(${$img})
      `
      : `
        linear-gradient(90deg,
          ${theme.colors.brandDarkA10},
          ${theme.colors.brandDarkA06} 55%,
          rgba(255,255,255,0)
        )
      `};

  background-size: cover;
  background-position: center;
`;

const BannerInner = styled.div`
  height: 100%;
  width: min(${({ theme }) => theme.layout.container}, calc(100% - 32px));
  margin: 0 auto;
  display: flex;
  align-items: flex-end;
  padding: 16px;
`;

const BannerText = styled.div`
  background: rgba(255, 255, 255, 0.78);
  backdrop-filter: blur(6px);
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  padding: 10px 12px;
  max-width: 720px;
`;

const BannerTitle = styled.div`
  font-weight: 1000;
  color: ${({ theme }) => theme.colors.brandDark};
  font-size: 24px;
`;

const BannerSub = styled.div`
  margin-top: 4px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 12px;
  line-height: 1.45;
`;

const SystemsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  /* Make tiles feel consistent */
  grid-auto-rows: 1fr;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

const AsideStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const SmallList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const MiniLink = styled.a`
  text-decoration: none;
  font-weight: 900;
  color: ${({ theme }) => theme.colors.secondaryBlue};

  &:hover {
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
  }
`;

/* Force “fit content” height for Focus Areas */
const FitCard = styled(Card)`
  height: fit-content;
  align-self: start;
`;

export default function ElementPage() {
  const { elementId } = useParams();
  const element = getElement(String(elementId));
  const systems = getSystemsForElement(String(elementId));

  if (!element) {
    return (
      <Container>
        <Breadcrumbs items={[{ label: "Elements", to: "/" }]} />
        <h2>Element not found</h2>
        <Link to="/">Back to preview</Link>
      </Container>
    );
  }

  const focusAreas =
    element.id === "10"
      ? ["Plans and Drills", "External Interfaces", "Lessons Learned"]
      : element.id === "5"
      ? ["Competency", "Health", "Security", "Safety"]
      : ["Governance", "Assurance", "Interfaces"];

  return (
    <div>
      {/* <Hero
        title={`Element ${element.number}: ${element.name}`}
        subtitle="Select a system below to view its document-style page and links."
      /> */}

      <Container>
        <Breadcrumbs
          items={[
            { label: "Elements", to: "/" },
            { label: `Element ${element.number}` },
          ]}
        />

        <Shell>
          <div>
            {/* <StatsRow>
              <Card $variant="tint" $pad="md">
                <StatValue>{systems.length}</StatValue>
                <StatLabel>Systems in this element</StatLabel>
              </Card>

              <Card $variant="alt" $pad="md">
                <StatValue>Corporate</StatValue>
                <StatLabel>Applicable across Seplat organisations</StatLabel>
              </Card>

              <Card $variant="alt" $pad="md">
                <StatValue>ARMS</StatValue>
                <StatLabel>Annual effectiveness review cycle</StatLabel>
              </Card>
            </StatsRow> */}
            <Banner $img={`/assets/elements/ops-mgt.jpg`}>
              <BannerInner>
                <BannerText>
                  <BannerTitle>{`${element.name}`}</BannerTitle>
                  {/* <BannerSub>
                  Use your existing dashboard for operational navigation and reporting.
                  </BannerSub> */}
                </BannerText>
              </BannerInner>
            </Banner>

            <Card $pad="lg">
              <SectionHeader title="Element Overview" />

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(0,1fr) 320px",
                  gap: 14,
                  alignItems: "start",
                }}
              >
                <div
                  style={{ fontSize: 16, lineHeight: 1.65, fontWeight: 650 }}
                >
                  Keep element-wide guidance, shared checklists, and links here.
                  Systems below contain the detailed requirements, documents,
                  evidence, and measures.
                </div>

                <FitCard $variant="alt" $pad="md">
                  <div style={{ fontWeight: 1000 }}>Focus areas</div>
                  <div style={{ marginTop: 10 }}>
                    <Chips>
                      {focusAreas.map((t) => (
                        <Badge key={t} $tone="soft">
                          {t}
                        </Badge>
                      ))}
                    </Chips>
                  </div>
                </FitCard>
              </div>

              <SectionHeader title="Systems" />

              <SystemsGrid>
                {systems.map((s, idx) => (
                  <FeatureTile
                    key={s.id}
                    to={`/elements/${element.id}/systems/${s.id}`}
                    layout="side"
                    title={`System ${s.id}: ${s.title}`}
                    description={s.summary}
                    tags={
                      idx === 0
                        ? ["Key system", "Internal"]
                        : ["Docs", "Measures"]
                    }
                    cta="Open system"
                    imageUrl={`/assets/systems/${s.id}.png`}
                  />
                ))}
              </SystemsGrid>
            </Card>
          </div>

          <AsideStack>
            <Card $variant="alt" $pad="lg">
              <SectionHeader title="Quick Actions" />
              <SmallList>
                <MiniLink href="#" target="_blank" rel="noreferrer">
                  Open Element SharePoint Folder
                </MiniLink>
                <MiniLink href="#" target="_blank" rel="noreferrer">
                  View Element Checklist Template
                </MiniLink>
                <MiniLink href="#" target="_blank" rel="noreferrer">
                  Contact Element Coordinator
                </MiniLink>
              </SmallList>
            </Card>

            {/* One “dark” box idea, uniform and not green-heavy */}
            <Card
              $pad="lg"
              style={{
                background: "rgba(20,60,137,0.10)",
                borderColor: "rgba(20,60,137,0.18)",
              }}
            >
              <SectionHeader
                title="Reminder"
                rightSlot={<Badge $tone="outline">Internal</Badge>}
              />
              <div style={{ fontWeight: 800, lineHeight: 1.6 }}>
                Use this page for navigation and shared guidance. Keep system
                evidence and measures inside each system.
              </div>
            </Card>
          </AsideStack>
        </Shell>
      </Container>
    </div>
  );
}
