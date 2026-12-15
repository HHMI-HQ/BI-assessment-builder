import React, { useState } from "react";
import styled from "styled-components";
import { useLazyQuery, useQuery } from "@apollo/client/react";
import { th } from "@coko/client";
import {
  GET_TOPICS_STATS,
  GET_SUBTOPICS_STATS,
  GET_ITEM_TYPE_STATS,
} from "../graphql";
import { Form, Layout, Select, Table, TabsStyled as Tabs } from "ui";
import { TopicStats, ItemTypeStats } from "ui";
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
  const [activeKey, setActiveKey] = useState("bybloomlevel");

  const [getTopicStats] = useLazyQuery(GET_TOPICS_STATS);
  const [getSubtopicStats] = useLazyQuery(GET_SUBTOPICS_STATS);
  const [getItemTypeStats] = useLazyQuery(GET_ITEM_TYPE_STATS);

  const { data } = useQuery(GET_ITEM_TYPE_STATS, {
    variables: {
      status: statusFilter,
    },
  });
  console.log(data);

  useEffect(() => {
    if (metadata) {
      setLoading(true);
      // switch between active tab key, and run appropriate query
      getTopicStats({
        variables: {
          status: statusFilter,
        },
      }).then(({ data: { getTopicStats } = {} }) => {
        setTopicCounts(getTopicStats);
        setLoading(false);
      });
    }
  }, [metadata, statusFilter]);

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

  const statCategories = [
    {
      label: "By Topic/Subtopic",
      key: "bytopic",
      children: (
        <TopicStats
          topicCounts={topicCounts}
          subtopicCounts={subtopicCounts}
          loading={loading}
          onExpandTopicRow={onExpandTopicRow}
          statusFilter={statusFilter}
        />
      ),
    },
    {
      label: "By Item Type",
      key: "bytype",
      children: (
        <ItemTypeStats
          itemTypesCount={data?.getItemTypeStats}
          loading={loading}
          statusFilter={statusFilter}
        />
      ),
    },
    {
      label: "By Bloom's Level",
      key: "bybloomlevel",
      children: (
        <StyledTable loading={loading} dataSource={[]}>
          <Column
            title="Bloom's Cognitive Level"
            dataIndex="bloomLevel"
            key="bloomLevel"
          />
          <Column
            title="Number of items"
            dataIndex="itemsPerBloomLevel"
            key="itemsPerBloomLevel"
          />
        </StyledTable>
      ),
    },
  ];

  const handleTabChange = (key) => {
    setActiveKey(key);
  };

  return (
    <Layout>
      <Layout.Content>
        <h1>Stats</h1>
        <p>
          <strong>
            Items not yet submitted by their authors are not included in the
            stats.
          </strong>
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
        <Tabs
          $activebg="#fff"
          activeKey={activeKey}
          items={statCategories}
          onChange={handleTabChange}
        />
      </Layout.Content>
    </Layout>
  );
};

export default StatsPage;
