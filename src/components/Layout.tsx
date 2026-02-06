import { Outlet } from "react-router-dom";
import styled from "styled-components";
import TopNav from "./TopNav";

const Body = styled.main`
  flex: 1;
`;

const Shell = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Footer = styled.footer`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.brand900};
  padding: 14px 0;
`;

const Container = styled.div`
  width: min(${({ theme }) => theme.layout.container}, calc(100% - 32px));
  margin: 0 auto;
`;

const FooterInner = styled.div`
  display: flex;
  justify-content: space-between;
  color: ${({ theme }) => theme.colors.text2};
  font-size: 12px;
`;

export default function Layout() {
  return (
    <Shell>
      <TopNav />
      <Body>
        <Outlet />
      </Body>
      <Footer>
        <Container>
          <FooterInner>
            <span>Internal use only</span>
            <span>Think Safety</span>
          </FooterInner>
        </Container>
      </Footer>
    </Shell>
  );
}
