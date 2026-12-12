const { getItemsPerTopics } = require('../../controllers/stats.controller')

const getTopicStatsResolver = async (_, { status }) => {
  return getItemsPerTopics(status)
}

module.exports = {
  Query: {
    getTopicStats: getTopicStatsResolver,
  },
}
