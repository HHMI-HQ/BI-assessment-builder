import React from "react";
import { useQuery } from "@apollo/client/react";
import { GET_TOPICS_STATS } from "../graphql";
import { Layout, Table } from "ui";
import { useMetadata } from "../utilities";

const { Column } = Table;

const StatsPage = () => {
  const { metadata } = useMetadata();

  const { data, loading } = useQuery(GET_TOPICS_STATS, {
    skip: !metadata,
    variables: {
      status: "",
    },
  });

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
      //   itemsPerTopic: Math.floor(Math.random() * 50),
    })),
  }));

  return (
    <Layout>
      <Layout.Content>
        <h1>Stats</h1>
        <Table loading={loading} dataSource={dataSource}>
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
        </Table>
      </Layout.Content>
    </Layout>
  );
};

export default StatsPage;
