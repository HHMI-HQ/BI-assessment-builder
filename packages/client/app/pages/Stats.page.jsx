import React, { useState } from "react";
import styled from "styled-components";
import { useLazyQuery, useQuery } from "@apollo/client/react";
import { th, grid } from "@coko/client";
import {
  GET_TOPICS_STATS,
  GET_SUBTOPICS_STATS,
  GET_ITEM_TYPE_STATS,
  GET_BLOOMS_LEVEL_STATS,
  GET_COURSE_STATS,
  GET_UNIT_STATS,
  GET_COURSE_TOPIC_STATS,
  GET_LO_STATS,
  GET_EK_STATS,
  GET_IB_LO_STATS,
  GET_AAMC_CONCEPT_STATS,
  GET_AAMC_CATEGORY_STATS,
  GET_CORE_CONCEPT_STATS,
  GET_SUBDISCIPLINE_STATS,
  GET_SUBDISCIPLINE_STATEMENT_STATS,
  GET_CORE_COMPETENCE_STATS,
  GET_SUBCOMPETENCE_STATS,
  GET_SUBCOMPETENCE_STATEMENT_STATS,
} from "../graphql";
import { H1, Form, Layout, Select, TabsStyled as Tabs } from "ui";
import { TopicStats, ItemTypeStats, BloomsLevelStats, CourseStats } from "ui";
import { useMetadata } from "../utilities";
import { useEffect } from "react";

const filterOptions = [
  {
    label: "Published",
    value: "published",
  },
  {
    label: "Submitted but still in editorial process",
    value: "submitted",
  },
  {
    label: "All",
    value: "",
  },
];

const PageHeader = styled(H1)`
  margin: 0 auto;
  text-align: center;

  @media (min-width: ${th("mediaQueries.small")}) {
    margin: ${grid(2)} auto;
  }
`;

const mergeData = (incoming) => (current) => {
  const merged = [
    ...current,
    ...incoming?.map((u) => ({
      value: u.value,
      count: u.count,
    })),
  ];
  const unique = [...new Map(merged.map((o) => [o.value, o])).values()];
  return unique;
};

const StatsPage = () => {
  const { metadata } = useMetadata();

  const [topicCounts, setTopicCounts] = useState([]);
  const [subtopicCounts, setSubtopicCounts] = useState([]);
  const [itemTypeCounts, setItemTypeCounts] = useState([]);
  const [bloomsLevelCounts, setBloomsLevelCounts] = useState([]);
  const [courseCounts, setCourseCounts] = useState([]);
  const [unitCounts, setUnitCounts] = useState([]);
  const [courseTopicCounts, setCourseTopicCounts] = useState([]);
  const [learningObjectivesCounts, setLearningObjectivesCounts] = useState([]);
  const [essentialKnowledgeCounts, setEssentialKnowledgeCounts] = useState([]);
  const [ibObjectivesCounts, setIbObjectivesCounts] = useState([]);
  const [aamcConceptCounts, setAamcConceptCounts] = useState([]);
  const [aamcCategoryCounts, setAamcCategoryCounts] = useState([]);
  const [coreConceptCounts, setCoreConceptCounts] = useState([]);
  const [subdisciplineCounts, setSubdisciplineCounts] = useState([]);
  const [subdisciplineStatementCounts, setSubdisciplineStatementCounts] =
    useState([]);
  const [coreCompetenceCounts, setCoreCompetenceCounts] = useState([]);
  const [subcompetenceCounts, setSubcompetenceCounts] = useState([]);
  const [subcompetenceStatementCounts, setSubcompetenceStatementCounts] =
    useState([]);

  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState("published");
  const [activeKey, setActiveKey] = useState("bytopic");

  const [getTopicStats] = useLazyQuery(GET_TOPICS_STATS);
  const [getSubtopicStats] = useLazyQuery(GET_SUBTOPICS_STATS);
  const [getItemTypeStats] = useLazyQuery(GET_ITEM_TYPE_STATS);
  const [getBloomsLevelStats] = useLazyQuery(GET_BLOOMS_LEVEL_STATS);
  const [getCourseStats] = useLazyQuery(GET_COURSE_STATS);
  const [getUnitStats] = useLazyQuery(GET_UNIT_STATS);
  const [getCourseTopicStats] = useLazyQuery(GET_COURSE_TOPIC_STATS);
  const [getLearningObjectivesStats] = useLazyQuery(GET_LO_STATS);
  const [getEssentialKnowledgeStats] = useLazyQuery(GET_EK_STATS);
  const [getIbObjectivesStats] = useLazyQuery(GET_IB_LO_STATS);
  const [getAamcConceptStats] = useLazyQuery(GET_AAMC_CONCEPT_STATS);
  const [getAamcCategoryStats] = useLazyQuery(GET_AAMC_CATEGORY_STATS);
  const [getCoreConceptsStats] = useLazyQuery(GET_CORE_CONCEPT_STATS);
  const [getSubdisciplineStats] = useLazyQuery(GET_SUBDISCIPLINE_STATS);
  const [getSubdisciplineStatementStats] = useLazyQuery(
    GET_SUBDISCIPLINE_STATEMENT_STATS,
  );
  const [getCoreCompetencesStats] = useLazyQuery(GET_CORE_COMPETENCE_STATS);
  const [getSubcompetenceStats] = useLazyQuery(GET_SUBCOMPETENCE_STATS);
  const [getSubcompetenceStatementStats] = useLazyQuery(
    GET_SUBCOMPETENCE_STATEMENT_STATS,
  );

  useEffect(() => {
    if (metadata) {
      setLoading(true);
      // switch between active tab key, and run appropriate query
      switch (activeKey) {
        case "bytopic":
          getTopicStats({
            variables: {
              status: statusFilter,
            },
          }).then(({ data: { getTopicStats } = {} }) => {
            setTopicCounts(getTopicStats);
            setLoading(false);
          });
          break;
        case "bytype":
          getItemTypeStats({
            variables: {
              status: statusFilter,
            },
          }).then(({ data: { getItemTypeStats } = {} }) => {
            setItemTypeCounts(getItemTypeStats);
            setLoading(false);
          });
          break;
        case "bybloomslevel":
          getBloomsLevelStats({
            variables: {
              status: statusFilter,
            },
          }).then(({ data: { getBloomsLevelStats } = {} }) => {
            setBloomsLevelCounts(getBloomsLevelStats);
            setLoading(false);
          });
          break;
        case "bycourse":
          getCourseStats({
            variables: {
              status: statusFilter,
            },
          }).then(({ data: { getCourseStats } = {} }) => {
            setCourseCounts(getCourseStats);
            setLoading(false);
          });
          break;
        default:
          setLoading(false);
          break;
      }
    }
  }, [metadata, statusFilter, activeKey]);

  const onExpandTopicRow = ({ key }) => {
    setLoading(true);
    getSubtopicStats({
      variables: {
        topic: key,
        status: statusFilter,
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

  const onExpandCourseRow = ({ key, type, courseRef }) => {
    let curriculaMutation;
    switch (type) {
      case "course":
        curriculaMutation = getUnitStats;
        break;
      case "unit":
        curriculaMutation = getCourseTopicStats;
        break;
      case "courseTopic":
        courseRef === "biBiology" || courseRef === "biEnvironmentalScience"
          ? (curriculaMutation = getIbObjectivesStats)
          : (curriculaMutation = getLearningObjectivesStats);
        break;
      case "learningObjective":
        curriculaMutation = getEssentialKnowledgeStats;
        break;
      case "aamc":
        curriculaMutation = getAamcConceptStats;
        break;
      case "aamc-concept":
        curriculaMutation = getAamcCategoryStats;
        break;
      case "coreConceptsRoot":
        curriculaMutation = getCoreConceptsStats;
        break;
      case "coreConcept":
        curriculaMutation = getSubdisciplineStats;
        break;
      case "subdiscipline":
        curriculaMutation = getSubdisciplineStatementStats;
        break;
      case "coreCompetencesRoot":
        curriculaMutation = getCoreCompetencesStats;
        break;
      case "coreCompetence":
        curriculaMutation = getSubcompetenceStats;
        break;
      case "subcompetence":
        curriculaMutation = getSubcompetenceStatementStats;
        break;
      default:
        break;
    }

    if (curriculaMutation) {
      setLoading(true);
      curriculaMutation({
        variables: {
          key,
          status: statusFilter,
        },
      }).then(({ data }) => {
        const mutationResults = Object.keys(data)[0];
        const mergeState = mergeData(data[mutationResults]);
        switch (mutationResults) {
          case "getUnitStats":
            setUnitCounts(mergeState);
            break;
          case "getCourseTopicStats":
            setCourseTopicCounts(mergeState);
            break;
          case "getLearningObjectivesStats":
            setLearningObjectivesCounts(mergeState);
            break;
          case "getEssentialKnowledgeStats":
            setEssentialKnowledgeCounts(mergeState);
            break;
          case "getIbObjectivesStats":
            setIbObjectivesCounts(mergeState);
            break;
          case "getAamcConceptStats":
            setAamcConceptCounts(mergeState);
            break;
          case "getAamcCategoryStats":
            setAamcCategoryCounts(mergeState);
            break;
          case "getCoreConceptsStats":
            setCoreConceptCounts(mergeState);
            break;
          case "getSubdisciplineStats":
            setSubdisciplineCounts(mergeState);
            break;
          case "getSubdisciplineStatementStats":
            setSubdisciplineStatementCounts(mergeState);
            break;
          case "getCoreCompetencesStats":
            setCoreCompetenceCounts(mergeState);
            break;
          case "getSubcompetenceStats":
            setSubcompetenceCounts(mergeState);
            break;
          case "getSubcompetenceStatementStats":
            setSubcompetenceStatementCounts(mergeState);
            break;
          default:
            break;
        }

        setLoading(false);
      });
    }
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
          itemTypesCount={itemTypeCounts}
          loading={loading}
          statusFilter={statusFilter}
        />
      ),
    },
    {
      label: "By Bloom's Level",
      key: "bybloomslevel",
      children: (
        <BloomsLevelStats
          bloomsLevelCount={bloomsLevelCounts}
          loading={loading}
          statusFilter={statusFilter}
        />
      ),
    },
    {
      label: "By Course",
      key: "bycourse",
      children: (
        <CourseStats
          aamcCategoryCounts={aamcCategoryCounts}
          aamcConceptCounts={aamcConceptCounts}
          coreConceptCounts={coreConceptCounts}
          subdisciplineCounts={subdisciplineCounts}
          subdisciplineStatementCounts={subdisciplineStatementCounts}
          coreCompetenceCounts={coreCompetenceCounts}
          subcompetenceCounts={subcompetenceCounts}
          subcompetenceStatementCounts={subcompetenceStatementCounts}
          coursesCounts={courseCounts}
          courseTopicCounts={courseTopicCounts}
          essentialKnowledgeCounts={essentialKnowledgeCounts}
          ibObjectivesCounts={ibObjectivesCounts}
          unitsCounts={unitCounts}
          learningObjectivesCounts={learningObjectivesCounts}
          loading={loading}
          onExpandCourseRow={onExpandCourseRow}
          statusFilter={statusFilter}
        />
      ),
    },
  ];

  const handleTabChange = (key) => {
    setActiveKey(key);
  };

  return (
    <Layout>
      <Layout.Content>
        <PageHeader>Stats</PageHeader>
        <Form layout="vertical" initialValues={{ status: statusFilter }}>
          <Form.Item
            name="status"
            label={
              <strong>
                Filter by item status - Items not yet submitted by their authors
                are not included in the stats
              </strong>
            }
          >
            <Select onChange={onStatusFilter} options={filterOptions} />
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
