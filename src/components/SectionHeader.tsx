// src/components/SectionHeader.tsx
import React from "react";
import styled from "styled-components";

const Wrap = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin: 18px 0 12px;
`;

const Title = styled.h2`
  margin: 0;
  font-size: ${({ theme }) => theme.typography.h2};
  font-weight: 1000;
  color: ${({ theme }) => theme.colors.brandDark};
`;

const Line = styled.div`
  height: 3px;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.headerUnderline};
  width: 84px;
  margin-top: 10px;
`;

const Left = styled.div`
  display: flex;
  flex-direction: column;
`;

export default function SectionHeader(props: { title: string; rightSlot?: React.ReactNode }) {
  return (
    <Wrap>
      <Left>
        <Title>{props.title}</Title>
        <Line />
      </Left>
      {props.rightSlot ?? null}
    </Wrap>
  );
}
