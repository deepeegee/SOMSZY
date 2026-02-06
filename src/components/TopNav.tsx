import styled from "styled-components";
import { Link } from "react-router-dom";
import { SOMS } from "../data/somsData";

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;
  background: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const Container = styled.div`
  width: min(${({ theme }) => theme.layout.container}, calc(100% - 32px));
  margin: 0 auto;
`;

const Inner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 0;
`;

const Brand = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

const Mark = styled.div`
  width: 34px;
  height: 34px;
  border-radius: 12px;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.brand600}, ${({ theme }) => theme.colors.brand900});
  box-shadow: 0 10px 20px ${({ theme }) => theme.colors.shadow};
`;

const BrandName = styled.div`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.muted};
  font-weight: 700;
`;

const BrandApp = styled.div`
  font-size: 16px;
  font-weight: 900;
  line-height: 1.1;
`;

const Nav = styled.nav`
  display: flex;
  gap: 12px;
`;

const NavLink = styled(Link)`
  text-decoration: none;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surfaceAlt};
  font-weight: 800;

  &:hover {
    border-color: ${({ theme }) => theme.colors.brand600};
  }
`;

const UserChip = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 10px 12px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme }) => theme.colors.surfaceAlt};
`;

const Dot = styled.span`
  width: 10px;
  height: 10px;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme }) => theme.colors.brand600};
`;

const UserLabel = styled.span`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.muted};
  font-weight: 800;
`;

export default function TopNav() {
  return (
    <Header>
      <Container>
        <Inner>
          <Brand>
            <Mark aria-hidden="true" />
            <div>
              <BrandName>{SOMS.orgName}</BrandName>
              <BrandApp>{SOMS.appName}</BrandApp>
            </div>
          </Brand>

          <Nav>
            <NavLink to="/">Preview</NavLink>
          </Nav>

          <UserChip title="User">
            <Dot />
            <UserLabel>Staff</UserLabel>
          </UserChip>
        </Inner>
      </Container>
    </Header>
  );
}
