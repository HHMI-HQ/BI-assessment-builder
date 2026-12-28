import { gql } from '@apollo/client'

const GET_TOPICS_STATS = gql`
  query GetTopicsStats($status: String!) {
    getTopicStats(status: $status) {
      value
      count
    }
  }
`

const GET_SUBTOPICS_STATS = gql`
  query GetSubtopicsStats($topic: String!, $status: String!) {
    getSubtopicStats(topic: $topic, status: $status) {
      value
      count
    }
  }
`

const GET_ITEM_TYPE_STATS = gql`
  query GetItemTypeStats($status: String!) {
    getItemTypeStats(status: $status) {
      value
      count
    }
  }
`

const GET_BLOOMS_LEVEL_STATS = gql`
  query GetBloomsLevelStats($status: String!) {
    getBloomsLevelStats(status: $status) {
      value
      count
    }
  }
`

const GET_COURSE_STATS = gql`
  query GetCourseStats($status: String!) {
    getCourseStats(status: $status) {
      value
      count
    }
  }
`

const GET_UNIT_STATS = gql`
  query GetUnitStats($key: String!, $status: String!) {
    getUnitStats(key: $key, status: $status) {
      value
      count
    }
  }
`

const GET_COURSE_TOPIC_STATS = gql`
  query GetCourseTopicStats($key: String!, $status: String!) {
    getCourseTopicStats(key: $key, status: $status) {
      value
      count
    }
  }
`

const GET_LO_STATS = gql`
  query GetLearningObjectivesStats($key: String!, $status: String!) {
    getLearningObjectivesStats(key: $key, status: $status) {
      value
      count
    }
  }
`

const GET_EK_STATS = gql`
  query GetEssentialKnowledgeStats($key: String!, $status: String!) {
    getEssentialKnowledgeStats(key: $key, status: $status) {
      value
      count
    }
  }
`

const GET_IB_LO_STATS = gql`
  query GetIbObjectivesStats($key: String!, $status: String!) {
    getIbObjectivesStats(key: $key, status: $status) {
      value
      count
    }
  }
`

const GET_AAMC_CONCEPT_STATS = gql`
  query GetAamcConceptStats($status: String!) {
    getAamcConceptStats(status: $status) {
      value
      count
    }
  }
`

const GET_AAMC_CATEGORY_STATS = gql`
  query GetAamcCategoryStats($key: String!, $status: String!) {
    getAamcCategoryStats(key: $key, status: $status) {
      value
      count
    }
  }
`

const GET_CORE_CONCEPT_STATS = gql`
  query GetCoreConceptsStats($status: String!) {
    getCoreConceptsStats(status: $status) {
      value
      count
    }
  }
`

const GET_SUBDISCIPLINE_STATS = gql`
  query GetSubdisciplineStats($key: String!, $status: String!) {
    getSubdisciplineStats(key: $key, status: $status) {
      value
      count
    }
  }
`

const GET_SUBDISCIPLINE_STATEMENT_STATS = gql`
  query GetSubdisciplineStatementStats($key: String!, $status: String!) {
    getSubdisciplineStatementStats(key: $key, status: $status) {
      value
      count
    }
  }
`

const GET_CORE_COMPETENCE_STATS = gql`
  query GetCoreCompetencesStats($status: String!) {
    getCoreCompetencesStats(status: $status) {
      value
      count
    }
  }
`

const GET_SUBCOMPETENCE_STATS = gql`
  query GetSubcompetenceStats($key: String!, $status: String!) {
    getSubcompetenceStats(key: $key, status: $status) {
      value
      count
    }
  }
`

const GET_SUBCOMPETENCE_STATEMENT_STATS = gql`
  query GetSubcompetenceStatementStats($key: String!, $status: String!) {
    getSubcompetenceStatementStats(key: $key, status: $status) {
      value
      count
    }
  }
`

export {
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
}
