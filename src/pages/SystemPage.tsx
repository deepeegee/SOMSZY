// src/pages/SystemPage.tsx
import styled from "styled-components";
import { Link, useParams } from "react-router-dom";
import SectionBlock from "../components/SectionBlock";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { getElement, getSystem } from "../data/somsData";
import { Card, CardLink } from "../components/Card";
import { Badge } from "../components/Badge";
import SectionHeader from "../components/SectionHeader";

const Page = styled.div`
  padding: 10px 0 44px;
`;

const Wrap = styled.div`
  width: min(${({ theme }) => theme.layout.container}, calc(100% - 32px));
  margin: 0 auto;
`;

const Shell = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 16px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

const Sheet = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.card};
  box-shadow: ${({ theme }) => theme.shadows.card};
  overflow: hidden;
`;

const Cover = styled.div`
  padding: 28px 28px 18px;
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.blueA14},
    ${({ theme }) => theme.colors.purpleA08} 52%,
    rgba(255,255,255,0.65)
  );
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const CoverTopLine = styled.div`
  font-size: 14px;
  font-weight: 900;
  color: ${({ theme }) => theme.colors.brandDark};
`;

const CoverMeta = styled.div`
  margin-top: 10px;
  font-size: 16px;
  font-weight: 900;
  color: ${({ theme }) => theme.colors.brandDark};
`;

const CoverTitle = styled.h1`
  margin: 10px 0 0;
  font-size: ${({ theme }) => theme.typography.h1};
  font-weight: 1000;
  letter-spacing: 0.2px;
  color: ${({ theme }) => theme.colors.text};
`;

const CoverSub = styled.div`
  margin-top: 10px;
  font-size: 15px;
  color: ${({ theme }) => theme.colors.muted};
  font-weight: 800;
  max-width: 860px;
`;

const MetaRow = styled.div`
  margin-top: 14px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const Body = styled.div`
  padding: 22px 28px 26px;
`;

const Summary = styled.p`
  margin: 0;
  font-size: 16px;
  line-height: 1.65;
  font-weight: 650;
  color: ${({ theme }) => theme.colors.text};
`;

const DocsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const DocTitle = styled.div`
  font-weight: 1000;
  font-size: 15px;
  color: ${({ theme }) => theme.colors.brandDark};
`;

const DocNote = styled.div`
  margin-top: 6px;
  font-size: 13px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.muted};
`;

const AsideStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const AsideLink = styled(Link)`
  text-decoration: none;
  font-weight: 1000;
  color: ${({ theme }) => theme.colors.secondaryBlue};

  &:hover {
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
  }
`;

const ExtLink = styled.a`
  text-decoration: none;
  font-weight: 1000;
  color: ${({ theme }) => theme.colors.secondaryBlue};

  &:hover {
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
  }
`;

const Bullets = styled.ul`
  margin: 8px 0 0;
  padding-left: 18px;

  li {
    margin: 8px 0;
    font-weight: 750;
    color: ${({ theme }) => theme.colors.text};
    line-height: 1.55;
  }
`;

export default function SystemPage() {
  const { elementId, systemId } = useParams();
  const element = getElement(String(elementId));
  const system = getSystem(String(elementId), String(systemId));

  if (!element || !system) {
    return (
      <Wrap>
        <Breadcrumbs items={[{ label: "Elements", to: "/" }]} />
        <h2>System not found</h2>
        <Link to="/">Back to preview</Link>
      </Wrap>
    );
  }

  const dummyOwner = element.id === "10" ? "HSE Function" : "OIMS Owner";
  const dummyLead = element.id === "10" ? "Emergency Response Lead" : "System Lead";

  return (
    <Page>
      <Wrap>
        <Breadcrumbs
          items={[
            { label: "Elements", to: "/" },
            { label: `Element ${element.number}`, to: `/elements/${element.id}` },
            { label: `System ${system.id}` },
          ]}
        />

        <Shell>
          <Sheet>
            <Cover>
              <CoverTopLine>Seplat Producing Nigeria Unlimited</CoverTopLine>
              <CoverMeta>SOMS System {system.id}</CoverMeta>
              <CoverTitle>{system.title}</CoverTitle>
              <CoverSub>
                Element {element.number}: {element.name}
              </CoverSub>

              <MetaRow>
                <Badge $tone="outline">Internal</Badge>
                <Badge $tone="outline">Reviewed annually</Badge>
              </MetaRow>
            </Cover>

            <Body>
              <SectionHeader title="Scope and Summary" />
              <Summary>{system.summary}</Summary>

              <SectionHeader title="Documents" rightSlot={<Badge $tone="outline">SharePoint</Badge>} />
              <DocsGrid>
                {system.documents.map((d) => (
                  <CardLink
                    key={d.label}
                    to="#"
                    as="a"
                    href={d.url}
                    target="_blank"
                    rel="noreferrer"
                    $variant="alt"
                    $pad="md"
                  >
                    <DocTitle>{d.label}</DocTitle>
                    <DocNote>{d.note ?? "Open document"}</DocNote>
                  </CardLink>
                ))}
              </DocsGrid>

              <SectionHeader title="System Content" />
              {system.sections.length === 0 ? (
                <Summary>No structured sections yet.</Summary>
              ) : (
                system.sections.map((section, idx) => <SectionBlock key={idx} section={section} />)
              )}

              <SectionHeader title="Revision Record" />
              <Card $variant="alt" $pad="md">
                <div style={{ display: "grid", gridTemplateColumns: "70px 1.3fr 150px 170px 170px", gap: 10, fontWeight: 1000 }}>
                  <div>Rev</div>
                  <div>Description</div>
                  <div>Date</div>
                  <div>Lead</div>
                  <div>Owner</div>
                </div>

                <div style={{ marginTop: 10, display: "grid", gap: 10 }}>
                  {system.revisionRecord.map((r, idx) => (
                    <Card key={idx} $pad="sm">
                      <div style={{ display: "grid", gridTemplateColumns: "70px 1.3fr 150px 170px 170px", gap: 10, fontSize: 13, fontWeight: 800 }}>
                        <div>{r.rev}</div>
                        <div>{r.description || "Update pending"}</div>
                        <div>{r.date || "-"}</div>
                        <div>{r.lead || "-"}</div>
                        <div>{r.owner || "-"}</div>
                      </div>
                    </Card>
                  ))}
                </div>
              </Card>
            </Body>
          </Sheet>

          <AsideStack>
            <Card $variant="alt" $pad="lg">
              <SectionHeader title="Quick Links" />
              <div style={{ display: "grid", gap: 10 }}>
                <AsideLink to={`/elements/${element.id}`}>Back to Element landing</AsideLink>
                <ExtLink href="#" target="_blank" rel="noreferrer">
                  Open System SharePoint Folder
                </ExtLink>
                <ExtLink href="#" target="_blank" rel="noreferrer">
                  View related checklists
                </ExtLink>
              </div>
            </Card>

            <Card $pad="lg">
              <SectionHeader title="Ownership" rightSlot={<Badge $tone="outline">Draft</Badge>} />
              <Bullets>
                <li>Owner: {dummyOwner}</li>
                <li>Lead: {dummyLead}</li>
                <li>Users: Internal staff and relevant contractors</li>
              </Bullets>
            </Card>

            <Card $pad="lg" style={{ background: "rgba(20,60,137,0.10)", borderColor: "rgba(20,60,137,0.18)" }}>
              <SectionHeader title="What good looks like" />
              <Bullets>
                <li>Clear expectations and minimum evidence</li>
                <li>Measures tracked and reviewed on schedule</li>
                <li>Actions closed out and lessons applied</li>
              </Bullets>
            </Card>
          </AsideStack>
        </Shell>
      </Wrap>
    </Page>
  );
}
