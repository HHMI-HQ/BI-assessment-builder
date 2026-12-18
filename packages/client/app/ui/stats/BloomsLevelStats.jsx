import React from "react";
import styled from "styled-components";
import { th, grid } from "@coko/client";
import { Table } from "../common";
import { useMetadata } from "../../utilities";

const StyledTable = styled(Table)`
  .ant-table-row-level-1 {
    background-color: ${th("colorBackgroundHue")};
  }
  .ant-table-row[data-row-key^="label-"] td {
    background-color: ${th("colorBackgroundHue")};
    color: ${th("colorSecondary")};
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
        { key: "label-higherOrder", bloomsLevel: "Higher-order" },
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
      ].toSpliced(5, 0, { key: "label-lowerOrder", bloomsLevel: "Lower-order" })
    : [];

  return (
    <StyledTable dataSource={dataSource} key={statusFilter} loading={loading}>
      <Column
        title="Bloom's Cognitive Level"
        dataIndex="bloomsLevel"
        key="bloomsLevel"
        onCell={(rec) => ({
          colSpan: rec.key.startsWith("label") ? 2 : 1,
        })}
      />
      <Column
        title="Number of items"
        dataIndex="itemsPerBloomsLevel"
        key="itemsPerBloomsLevel"
        onCell={(rec) => ({
          colSpan: rec.key.startsWith("label") ? 0 : 1,
        })}
      />
    </StyledTable>
  );
};

export default BloomsLevelStats;
