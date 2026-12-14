import React, { useState } from "react";
import styled from "styled-components";
import { useLazyQuery } from "@apollo/client/react";
import { th } from "@coko/client";
import { GET_TOPICS_STATS, GET_SUBTOPICS_STATS } from "../graphql";
import { Form, Layout, Select, Table } from "ui";
import { useMetadata } from "../utilities";
import { useEffect } from "react";

const { Column } = Table;

const StyledTable = styled(Table)`
  .ant-table-row-level-1 {
    background-color: ${th("colorBackgroundHue")};
  }
`;

const StyledSelect = styled(Select)`
  display: block;
  max-width: 700px;
`;

const StatsPage = () => {
  const { metadata } = useMetadata();

  const [topicCounts, setTopicCounts] = useState([]);
  const [subtopicCounts, setSubtopicCounts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState("");

  const [getTopicStats] = useLazyQuery(GET_TOPICS_STATS);

  const [getSubtopicStats] = useLazyQuery(GET_SUBTOPICS_STATS);

  useEffect(() => {
    if (metadata) {
      setLoading(true);
      getTopicStats({
        variables: {
          status: statusFilter,
        },
      }).then(({ data: { getTopicStats } = {} }) => {
        console.log(getTopicStats);
        setTopicCounts(getTopicStats);
        setLoading(false);
      });
    }
  }, [metadata, statusFilter]);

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

  const onExpandTopicRow = ({ key }) => {
    setLoading(true);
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
      setLoading(false);
    });
  };

  const onStatusFilter = (value) => {
    setStatusFilter(value);
  };

  return (
    <Layout>
      <Layout.Content>
        <h1>Stats</h1>
        <p>
          Number of items tagged with each topic and subtopic. An item may be
          tagged with more than one topic or subtopic at a time.
        </p>
        <Form layout="vertical" initialValues={{ status: "" }}>
          <Form.Item
            name="status"
            label="Filter by item status. By default, items of all statuses are included in the statistics."
          >
            <StyledSelect
              onChange={onStatusFilter}
              options={[
                {
                  label: "All",
                  value: "",
                },
                {
                  label: "Published",
                  value: "published",
                },
                {
                  label: "Submitted but still in editorial process",
                  value: "submitted",
                },
              ]}
            />
          </Form.Item>
        </Form>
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
