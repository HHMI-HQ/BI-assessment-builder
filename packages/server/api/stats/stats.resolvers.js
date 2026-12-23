const {
  getItemsPerTopics,
  getItemsPerSubtopic,
  getItemTypeStats,
  getBloomsLevelStats,
  getCourseStats,
  getUnitStats,
  getCourseTopicStats,
  getLearningObjectivesStats,
  getEssentialKnowledgeStats,
  getIbObjectivesStats,
  getAamcConceptStats,
  getAamcCategoryStats,
} = require('../../controllers/stats.controller')

const getTopicStatsResolver = async (_, { status }) => {
  return getItemsPerTopics(status)
}

const getSubtopicsStatsResovler = async (_, { topic, status }) => {
  return getItemsPerSubtopic(topic, status)
}

const getItemTypeStatsResovler = async (_, { status }) => {
  return getItemTypeStats(status)
}

const getBloomsLevelStatsResovler = async (_, { status }) => {
  return getBloomsLevelStats(status)
}

const getCourseStatsResovler = async (_, { status }) => {
  return getCourseStats(status)
}

const getUnitStatsResolver = async (_, { key, status }) => {
  return getUnitStats(key, status)
}

const getCourseTopicStatsResolver = async (_, { key, status }) => {
  return getCourseTopicStats(key, status)
}

const getLearningObjectivesStatsResolver = async (_, { key, status }) => {
  return getLearningObjectivesStats(key, status)
}

const getEssentialKnowledgeStatsResolver = async (_, { key, status }) => {
  return getEssentialKnowledgeStats(key, status)
}

const getIbObjectivesStatsResolver = async (_, { key, status }) => {
  return getIbObjectivesStats(key, status)
}

const getAamcConceptStatsResolver = async (_, { status }) => {
  return getAamcConceptStats(status)
}

const getAamcCategoryStatsResolver = async (_, { key, status }) => {
  return getAamcCategoryStats(key, status)
}

module.exports = {
  Query: {
    getTopicStats: getTopicStatsResolver,
    getSubtopicStats: getSubtopicsStatsResovler,
    getItemTypeStats: getItemTypeStatsResovler,
    getBloomsLevelStats: getBloomsLevelStatsResovler,
    getCourseStats: getCourseStatsResovler,
    getUnitStats: getUnitStatsResolver,
    getCourseTopicStats: getCourseTopicStatsResolver,
    getLearningObjectivesStats: getLearningObjectivesStatsResolver,
    getEssentialKnowledgeStats: getEssentialKnowledgeStatsResolver,
    getIbObjectivesStats: getIbObjectivesStatsResolver,
    getAamcConceptStats: getAamcConceptStatsResolver,
    getAamcCategoryStats: getAamcCategoryStatsResolver,
  },
}
