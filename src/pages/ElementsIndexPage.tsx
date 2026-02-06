// src/pages/ElementsIndexPage.tsx
import styled from "styled-components";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import { SOMS, getSystemsForElement } from "../data/somsData";

const Container = styled.div`
  width: min(${({ theme }) => theme.layout.container}, calc(100% - 32px));
  margin: 0 auto;
  padding: 18px 0 38px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 420px 1fr;
  gap: 18px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

const Panel = styled.div`
  background: ${({ theme }) => theme.colors.surfaceAlt};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.card};
  box-shadow: ${({ theme }) => theme.shadows.card};
  padding: 16px;
`;

const WheelWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const WheelImage = styled.img`
  width: 100%;
  border-radius: ${({ theme }) => theme.radii.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: ${({ theme }) => theme.shadows.card};
`;

const WheelNote = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.muted};
  line-height: 1.55;
  font-weight: 700;
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Item = styled.details`
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.surface};
  overflow: hidden;
  box-shadow: 0 10px 20px rgba(16, 44, 29, 0.06);

  &[open] {
    border-color: ${({ theme }) => theme.colors.brandBrightA45};
  }
`;

const Summary = styled.summary`
  cursor: pointer;
  list-style: none;
  padding: 12px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;

  font-weight: 900;
  color: ${({ theme }) => theme.colors.brandDark};

  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.brandBrightA10},
    ${({ theme }) => theme.colors.brandDarkA06} 55%,
    rgba(255, 255, 255, 0)
  );

  &::-webkit-details-marker {
    display: none;
  }

  &:hover {
    background: linear-gradient(
      90deg,
      ${({ theme }) => theme.colors.brandBrightA18},
      ${({ theme }) => theme.colors.brandDarkA10} 55%,
      rgba(255, 255, 255, 0)
    );
  }
`;

const ElementLink = styled(Link)`
  text-decoration: none;
  font-size: 15px;
  font-weight: 1000;
  color: ${({ theme }) => theme.colors.brandDark};

  &:hover {
    color: ${({ theme }) => theme.colors.brandMid};
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
  }
`;

const Hint = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.muted};
  font-weight: 800;
`;

const Systems = styled.div`
  padding: 8px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: ${({ theme }) => theme.colors.surface};

  color: ${({ theme }) => theme.colors.brandDark};
`;

const SystemLink = styled(Link)`
  text-decoration: none;
  font-size: 13px;
  font-weight: 800;
  border-left: 3px solid ${({ theme }) => theme.colors.brandBrightA45};
  padding-left: 10px;

  color: ${({ theme }) => theme.colors.brandDark} !important;

  &:link,
  &:visited,
  &:active {
    color: ${({ theme }) => theme.colors.brandDark} !important;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.brandMid} !important;
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
  }
`;

const Empty = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.muted};
  font-weight: 700;
`;

export default function ElementsIndexPage() {
  return (
    <div>
      <Hero title={SOMS.directoryTitle} subtitle={SOMS.directorySubtitle} />

      <Container>
        <Grid>
          <WheelWrap>
            <WheelImage src="/assets/soms-wheel.png" alt="SOMS elements wheel" />
            <WheelNote>
              This page is a directory only. Your existing dashboard can link directly into any Element or System page.
            </WheelNote>
          </WheelWrap>

          <Panel>
            <List>
              {SOMS.elements.map((el) => {
                const systems = getSystemsForElement(el.id);

                return (
                  <Item key={el.id}>
                    <Summary>
                      <ElementLink
                        to={`/elements/${el.id}`}
                        onClick={(e) => e.stopPropagation()}
                        title={`Open Element ${el.number}`}
                      >
                        {el.name}
                      </ElementLink>
                      <Hint>{systems.length} systems</Hint>
                    </Summary>

                    <Systems>
                      {systems.length === 0 ? (
                        <Empty>No systems configured</Empty>
                      ) : (
                        systems.map((s) => (
                          <SystemLink key={s.id} to={`/elements/${el.id}/systems/${s.id}`}>
                            System {s.id}
                          </SystemLink>
                        ))
                      )}
                    </Systems>
                  </Item>
                );
              })}
            </List>
          </Panel>
        </Grid>
      </Container>
    </div>
  );
}
