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



const Title = styled.h2`
  margin: 0 0 10px;
  font-size: 16px;
`;



const RightPanel = styled.div`
  background: ${({ theme }) => theme.colors.panel};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.card};
  box-shadow: ${({ theme }) => theme.shadows.card};
  padding: 16px;
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Item = styled.details`
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 12px;
  background: rgba(255,255,255,0.02);
  overflow: hidden;
`;

const Summary = styled.summary`
  cursor: pointer;
  list-style: none;
  padding: 10px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;

  &::-webkit-details-marker {
    display: none;
  }
`;

const ElementLink = styled(Link)`
  text-decoration: none;
  font-size: 13px;
  font-weight: 900;

  &:hover {
    color: ${({ theme }) => theme.colors.brand600};
  }
`;

const Hint = styled.span`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.muted};
`;

const Systems = styled.div`
  padding: 8px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: ${({ theme }) => theme.colors.surface};

  /* Ensure any inherited color is not washing out children */
  color: ${({ theme }) => theme.colors.brand900};
`;

const SystemLink = styled(Link)`
  text-decoration: none;
  font-size: 13px;
  font-weight: 800;
  border-left: 3px solid rgba(98, 184, 70, 0.45);
  padding-left: 10px;

  /* Force link color for all states */
  color: ${({ theme }) => theme.colors.brand900} !important;

  &:link {
    color: ${({ theme }) => theme.colors.brand900} !important;
  }

  &:visited {
    color: ${({ theme }) => theme.colors.brand900} !important;
  }

  &:active {
    color: ${({ theme }) => theme.colors.brand900} !important;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.brand600} !important;
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
  }
`;


const Empty = styled.div`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.muted};
`;

export default function PreviewLandingPage() {
  return (
    <div>
      <Hero
        title="SOMS Preview Landing"
        subtitle="For internal review only. Open any Element page and its Systems from here."
      />

      <Container>
        <Grid>
            <RightPanel>
            <Title>All Elements</Title>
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
                        Element {el.number}: {el.name}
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
          </RightPanel>
        </Grid>
      </Container>
    </div>
  );
}
