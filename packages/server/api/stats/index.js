const fs = require('fs')
const path = require('path')

const statsResolvers = require('./stats.resolvers')

module.exports = {
  typeDefs: fs.readFileSync(path.join(__dirname, 'stats.graphql'), 'utf-8'),
  resolvers: statsResolvers,
}
