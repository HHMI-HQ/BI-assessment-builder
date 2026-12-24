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

const TopicStats = ({
  statusFilter,
  loading,
  onExpandTopicRow,
  topicCounts = [],
  subtopicCounts,
}) => {
  const { metadata } = useMetadata();

  const dataSource = metadata?.topics.map((topic) => ({
    key: topic.value,
    topicName: topic.label,
    itemsPerTopic:
      topicCounts && topicCounts.find((t) => t.value === topic.value)
        ? topicCounts.find((t) => t.value === topic.value)?.count
        : "0",
    children: topic.subtopics.map((subtopic) => ({
      key: subtopic.value,
      topicName: subtopic.label,
      itemsPerTopic:
        subtopicCounts.find((s) => s.value === subtopic.value)?.count || 0,
    })),
  }));

  return (
    <StyledTable
      dataSource={dataSource}
      expandable={{
        onExpand: (expanded, rec) => expanded && onExpandTopicRow(rec),
        // expandedRowRender: () => {},
        // showExpandAll: true,
      }}
      key={statusFilter}
      loading={loading}
    >
      <Column dataIndex="topicName" key="topicName" title="Topic / subtopic" />
      <Column
        dataIndex="itemsPerTopic"
        key="itemsPerTopic"
        title="Number of items"
      />
    </StyledTable>
  );
};

export default TopicStats;
