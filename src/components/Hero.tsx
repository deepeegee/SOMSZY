import styled from "styled-components";

const Wrap = styled.section`
  padding: 26px 0 18px;
  background: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const Container = styled.div`
  width: min(${({ theme }) => theme.layout.container}, calc(100% - 32px));
  margin: 0 auto;
`;

const Title = styled.h1`
  margin: 0;
  font-size: ${({ theme }) => theme.typography.h1};
  font-weight: 1000;
  color: ${({ theme }) => theme.colors.brand900};
`;

const Subtitle = styled.p`
  margin: 10px 0 0;
  font-size: 16px;
  line-height: 1.6;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.muted};
  max-width: 980px;
`;

const Accent = styled.div`
  height: 6px;
  margin-top: 16px;
  border-radius: 99px;
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.brandDarkA10},
    ${({ theme }) => theme.colors.brandDarkA10},
    ${({ theme }) => theme.colors.brandDarkA10}
  );
  `;

export default function Hero(props: { title: string; subtitle?: string }) {
  return (
    <Wrap>
      <Container>
        <Title>{props.title}</Title>
        {props.subtitle ? <Subtitle>{props.subtitle}</Subtitle> : null}
        <Accent />
      </Container>
    </Wrap>
  );
}
