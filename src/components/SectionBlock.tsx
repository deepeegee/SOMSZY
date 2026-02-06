import styled from "styled-components";
import type { SystemSection } from "../data/somsData";
import { Badge } from "./Badge";

const Wrap = styled.section`
  padding: 14px 0;
  border-top: 1px solid ${({ theme }) => theme.colors.border};

  &:first-child {
    border-top: none;
  }
`;

const Heading = styled.h3`
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 1000;
  color: ${({ theme }) => theme.colors.brandDark};
`;

const Body = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.65;
  font-weight: 650;
`;

const List = styled.ul`
  margin: 10px 0 0;
  padding-left: 18px;
`;

const ListItem = styled.li`
  margin: 10px 0;
`;

const ListTitle = styled.div`
  font-weight: 1000;
  color: ${({ theme }) => theme.colors.text};
`;

const ListBody = styled.div`
  margin-top: 4px;
  color: ${({ theme }) => theme.colors.muted};
  line-height: 1.6;
  font-weight: 700;
`;

const Note = styled.div`
  margin-top: 12px;
  padding: 12px 12px;
  border-radius: ${({ theme }) => theme.radii.card};
  border: 1px solid ${({ theme }) => theme.colors.brandBrightA45};
  background: ${({ theme }) => theme.colors.brandBrightA10};
  color: ${({ theme }) => theme.colors.text};
  font-weight: 700;
  line-height: 1.6;
`;

export default function SectionBlock({ section }: { section: SystemSection }) {
  return (
    <Wrap>
      <Heading>{section.heading}</Heading>
      {section.body ? <Body>{section.body}</Body> : null}

      {section.list && section.list.length > 0 ? (
        <List>
          {section.list.map((item, idx) => (
            <ListItem key={idx}>
              <ListTitle>{item.title}</ListTitle>
              {item.body ? <ListBody>{item.body}</ListBody> : null}
            </ListItem>
          ))}
        </List>
      ) : null}

      {section.note ? (
        <Note>
          <Badge $tone="outline">Note</Badge> {section.note}
        </Note>
      ) : null}
    </Wrap>
  );
}
