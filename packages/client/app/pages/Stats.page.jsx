import React, { useState } from "react";
import styled from "styled-components";
import { useQuery, useLazyQuery } from "@apollo/client/react";
import { th } from "@coko/client";
import { GET_TOPICS_STATS, GET_SUBTOPICS_STATS } from "../graphql";
import { Layout, Table } from "ui";
import { useMetadata } from "../utilities";

const { Column } = Table;

const StyledTable = styled(Table)`
  .ant-table-row-level-1 {
    background-color: ${th("colorBackgroundHue")};
  }
`;

const StatsPage = () => {
  const { metadata } = useMetadata();

  const [subtopicCounts, setSubtopicCounts] = useState([]);
  const { data, loading } = useQuery(GET_TOPICS_STATS, {
    skip: !metadata,
    variables: {
      status: "",
    },
  });

  const [getSubtopicStats] = useLazyQuery(GET_SUBTOPICS_STATS);

  const dataSource = metadata?.topics.map((topic) => ({
    key: topic.value,
    topicName: topic.label,
    itemsPerTopic:
      data && data.getTopicStats.find((t) => t.value === topic.value)
        ? data.getTopicStats.find((t) => t.value === topic.value)?.count
        : "0",
    children: topic.subtopics.map((subtopic) => ({
      key: subtopic.value,
      topicName: subtopic.label,
      itemsPerTopic:
        subtopicCounts.find((s) => s.value === subtopic.value)?.count || 0,
    })),
  }));

  const onExpandTopicRow = ({ key }) => {
    getSubtopicStats({
      variables: {
        topic: key,
        status: "",
      },
    }).then(({ data: { getSubtopicStats: subtopicStats } = {} }) => {
      setSubtopicCounts((current) => {
        const merged = [
          ...current,
          ...subtopicStats.map((s) => ({ value: s.value, count: s.count })),
        ];
        const unique = [...new Map(merged.map((o) => [o.value, o])).values()];
        return unique;
      });
    });
  };

  return (
    <Layout>
      <Layout.Content>
        <h1>Stats</h1>
        <StyledTable
          loading={loading}
          dataSource={dataSource}
          expandable={{
            onExpand: (expanded, rec) => expanded && onExpandTopicRow(rec),
          }}
        >
          {/* <ColumnGroup title="By Topic"> */}
          <Column
            title="Topic / subtopic"
            dataIndex="topicName"
            key="topicName"
          />
          <Column
            title="Number of items"
            dataIndex="itemsPerTopic"
            key="itemsPerTopic"
          />
          {/* </ColumnGroup> */}
        </StyledTable>
      </Layout.Content>
    </Layout>
  );
};

export default StatsPage;
