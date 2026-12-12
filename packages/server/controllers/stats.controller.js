// const metadata = require('./metadataValues')
const { Question } = require('../models')

// eslint-disable-next-line no-unused-vars
const getItemsPerTopics = async (status = '') => {
  //   const topics = metadata.topics.map(t => t.value)

  const query = Question.query()
    .leftJoin(
      'question_versions',
      'questions.id',
      'question_versions.question_id',
    )
    .select(
      'questions.id',
      'question_versions.published',
      'question_versions.topics',
    )
    .distinctOn('questions.id')
    .orderBy([
      'questions.id',
      { column: 'question_versions.created', order: 'desc' },
    ])
    .first()

  query.as('q1')

  const parentQuery = Question.query().select('*').from(query)
  //   if status !== "" apply status filter, e.g.:
  // .where({
  //   published: true,
  // })

  const data = await parentQuery

  const counts = data
    .map(q => q.topics)
    .flat()
    .reduce((acc, { topic }) => {
      const existing = acc.find(item => item.value === topic)
      if (existing) {
        existing.count += 1
      } else {
        acc.push({ value: topic, count: 1 })
      }
      return acc
    }, [])

  return counts
}

module.exports = {
  getItemsPerTopics,
}
