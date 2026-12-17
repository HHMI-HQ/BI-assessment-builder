import React from "react";
import styled from "styled-components";
import { th, grid } from "@coko/client";
import { Table } from "../common";
import { useMetadata } from "../../utilities";

const StyledTable = styled(Table)`
  .ant-table-row-level-1 {
    background-color: ${th("colorBackgroundHue")};
  }
  .ant-table-row:first-child td,
  .ant-table-row:nth-child(6) td {
    background-color: ${th("colorBackgroundHue")};
    font-size: ${th("fontSizeBaseSmall")};
    padding-block: ${grid(1)};

    &:hover {
      background-color: ${th("colorBackgroundHue")};
    }
  }
`;

const { Column } = Table;

const BloomsLevelStats = ({ statusFilter, loading, bloomsLevelCount = [] }) => {
  const { metadata } = useMetadata();

  const dataSource = metadata
    ? [
        { key: "higherOrder", bloomsLevel: "Higher-order" },
        ...metadata?.blooms.cognitive
          .map((e) => e.options)
          .flat()
          .map((level) => ({
            key: level.value,
            bloomsLevel: level.label,
            itemsPerBloomsLevel:
              bloomsLevelCount &&
              bloomsLevelCount.find((t) => t.value === level.value)
                ? bloomsLevelCount.find((t) => t.value === level.value)?.count
                : 0,
          })),
      ].toSpliced(5, 0, { key: "lowerOrder", bloomsLevel: "Lower-order" })
    : [];

  return (
    <StyledTable dataSource={dataSource} key={statusFilter} loading={loading}>
      <Column
        title="Bloom's Cognitive Level"
        dataIndex="bloomsLevel"
        key="bloomsLevel"
        onCell={(_, rowIndex) => ({
          colSpan: rowIndex === 0 || rowIndex === 5 ? 2 : 1,
        })}
      />
      <Column
        title="Number of items"
        dataIndex="itemsPerBloomsLevel"
        key="itemsPerBloomsLevel"
        onCell={(_, rowIndex) => ({
          colSpan: rowIndex === 0 || rowIndex === 5 ? 0 : 1,
        })}
      />
    </StyledTable>
  );
};

export default BloomsLevelStats;
