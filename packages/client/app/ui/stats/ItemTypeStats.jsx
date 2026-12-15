import React from "react";
import styled from "styled-components";
import { th } from "@coko/client";
import { Table } from "../common";
import { useMetadata } from "../../utilities";

const StyledTable = styled(Table)`
  .ant-table-row-level-1 {
    background-color: ${th("colorBackgroundHue")};
  }
`;

const { Column } = Table;

const ItemTypeStats = ({ statusFilter, loading, itemTypesCount = [] }) => {
  const { metadata } = useMetadata();
  console.log("metadata in TopicStats");
  console.log(metadata);

  const dataSource = metadata?.questionTypes
    .map((e) => e.options)
    .flat()
    .map((type) => ({
      key: type.value,
      itemType: type.label,
      itemsPerType:
        itemTypesCount && itemTypesCount.find((t) => t.value === type.value)
          ? itemTypesCount.find((t) => t.value === type.value)?.count
          : 0,
    }));

  return (
    <StyledTable dataSource={dataSource} key={statusFilter} loading={loading}>
      <Column dataIndex="itemType" key="itemType" title="Item type" />
      <Column
        dataIndex="itemsPerType"
        key="itemsPerType"
        title="Number of items"
      />
    </StyledTable>
  );
};

export default ItemTypeStats;
