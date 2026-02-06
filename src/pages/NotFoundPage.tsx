import styled from "styled-components";
import { Link } from "react-router-dom";

const Container = styled.div`
  width: min(${({ theme }) => theme.layout.container}, calc(100% - 32px));
  margin: 0 auto;
  padding: 18px 0 38px;
`;

const Muted = styled.p`
  color: ${({ theme }) => theme.colors.muted};
`;

export default function NotFoundPage() {
  return (
    <Container>
      <h2>Page not found</h2>
      <Muted>This route is not configured in this prototype.</Muted>
      <Link to="/elements/10">Open an element</Link>
    </Container>
  );
}
