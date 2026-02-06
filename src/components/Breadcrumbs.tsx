import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";

const Wrap = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  margin: 14px 0 18px;
  color: ${({ theme }) => theme.colors.muted};
  font-weight: 800;
`;

const CrumbLink = styled(Link)`
  color: ${({ theme }) => theme.colors.brandDark};
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.colors.brandMid};
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
  }
`;


const Sep = styled.span`
  color: ${({ theme }) => theme.colors.muted};
`;

export function Breadcrumbs(props: {
  items: Array<{ label: string; to?: string }>;
}) {
  return (
    <Wrap>
      {props.items.map((it, idx) => (
        <React.Fragment key={`${it.label}-${idx}`}>
          {idx > 0 ? <Sep>/</Sep> : null}
          {it.to ? <CrumbLink to={it.to}>{it.label}</CrumbLink> : <span>{it.label}</span>}
        </React.Fragment>
      ))}
    </Wrap>
  );
}
