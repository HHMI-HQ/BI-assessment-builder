const { getMetadataOptimized } = require('./courseMetadata.controller')
const { Question } = require('../models')

const getItemsPerTopics = async (status = '') => {
  const query = Question.query()
    .leftJoin(
      'question_versions',
      'questions.id',
      'question_versions.question_id',
    )
    .select(
      'questions.id',
      'question_versions.submitted',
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

  const parentQuery = Question.query()
    .select('*')
    .from(query)
    .where({ submitted: true })

  if (status !== '') {
    switch (status) {
      case 'published':
        parentQuery.where({
          published: true,
        })
        break
      case 'submitted':
        parentQuery.where({
          published: false,
        })
        break
      default:
        break
    }
  }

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

const getItemsPerSubtopic = async (parentTopic, status = '') => {
  const metadata = await getMetadataOptimized()
  const selectedTopic = metadata.topics.find(t => t.value === parentTopic)

  const query = Question.query()
    .leftJoin(
      'question_versions',
      'questions.id',
      'question_versions.question_id',
    )
    .select(
      'questions.id',
      'question_versions.submitted',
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

  const parentQuery = Question.query()
    .select('*')
    .from(query)
    .where({ submitted: true })
    .whereJsonSupersetOf('topics', [{ topic: parentTopic }])

  if (status !== '') {
    switch (status) {
      case 'published':
        parentQuery.where({
          published: true,
        })
        break
      case 'submitted':
        parentQuery.where({
          published: false,
        })
        break
      default:
        break
    }
  }

  const data = await parentQuery

  const counts = data
    .map(q => q.topics)
    .flat()
    .reduce((acc, { subtopic }) => {
      if (selectedTopic.subtopics.findIndex(s => s.value === subtopic) !== -1) {
        const existing = acc.find(item => item.value === subtopic)
        if (existing) {
          existing.count += 1
        } else {
          acc.push({ value: subtopic, count: 1 })
        }
        return acc
      }
      return acc
    }, [])

  return counts
}

const getItemTypeStats = async (status = '') => {
  const query = Question.query()
    .leftJoin(
      'question_versions',
      'questions.id',
      'question_versions.question_id',
    )
    .select(
      'questions.id',
      'question_versions.submitted',
      'question_versions.published',
      'question_versions.question_type',
    )
    .distinctOn('questions.id')
    .orderBy([
      'questions.id',
      { column: 'question_versions.created', order: 'desc' },
    ])
    .first()

  query.as('q1')

  const parentQuery = Question.query()
    .select('*')
    .from(query)
    .where({ submitted: true })

  if (status !== '') {
    switch (status) {
      case 'published':
        parentQuery.where({
          published: true,
        })
        break
      case 'submitted':
        parentQuery.where({
          published: false,
        })
        break
      default:
        break
    }
  }

  const data = await parentQuery

  const counts = data
    .map(q => q.questionType)
    .flat()
    .reduce((acc, questionType) => {
      const existing = acc.find(item => item.value === questionType)
      if (existing) {
        existing.count += 1
      } else {
        acc.push({ value: questionType, count: 1 })
      }
      return acc
    }, [])

  return counts
}

const getBloomsLevelStats = async status => {
  const query = Question.query()
    .leftJoin(
      'question_versions',
      'questions.id',
      'question_versions.question_id',
    )
    .select(
      'questions.id',
      'question_versions.submitted',
      'question_versions.published',
      'question_versions.cognitive_level',
    )
    .distinctOn('questions.id')
    .orderBy([
      'questions.id',
      { column: 'question_versions.created', order: 'desc' },
    ])
    .first()

  query.as('q1')

  const parentQuery = Question.query()
    .select('*')
    .from(query)
    .where({ submitted: true })

  if (status !== '') {
    switch (status) {
      case 'published':
        parentQuery.where({
          published: true,
        })
        break
      case 'submitted':
        parentQuery.where({
          published: false,
        })
        break
      default:
        break
    }
  }

  const data = await parentQuery

  const counts = data
    .map(q => q.cognitiveLevel)
    .flat()
    .reduce((acc, cognitiveLevel) => {
      const existing = acc.find(item => item.value === cognitiveLevel)
      if (existing) {
        existing.count += 1
      } else {
        acc.push({ value: cognitiveLevel, count: 1 })
      }
      return acc
    }, [])

  return counts
}

const getCourseStats = async (status = '') => {
  const query = Question.query()
    .leftJoin(
      'question_versions',
      'questions.id',
      'question_versions.question_id',
    )
    .select(
      'questions.id',
      'question_versions.submitted',
      'question_versions.published',
      'question_versions.courses',
    )
    .distinctOn('questions.id')
    .orderBy([
      'questions.id',
      { column: 'question_versions.created', order: 'desc' },
    ])
    .first()

  query.as('q1')

  const parentQuery = Question.query()
    .select('*')
    .from(query)
    .where({ submitted: true })

  if (status !== '') {
    switch (status) {
      case 'published':
        parentQuery.where({
          published: true,
        })
        break
      case 'submitted':
        parentQuery.where({
          published: false,
        })
        break
      default:
        break
    }
  }

  const data = await parentQuery

  const counts = data
    .map(q => q.courses)
    .flat()
    .reduce((acc, { course }) => {
      const existing = acc.find(item => item.value === course)
      if (existing) {
        existing.count += 1
      } else {
        acc.push({ value: course, count: 1 })
      }
      return acc
    }, [])

  return counts
}

const getUnitStats = async (course, status = '') => {
  const metadata = await getMetadataOptimized()
  const selectedCourse = metadata.frameworks.find(c => c.id === course)

  const query = Question.query()
    .leftJoin(
      'question_versions',
      'questions.id',
      'question_versions.question_id',
    )
    .select(
      'questions.id',
      'question_versions.submitted',
      'question_versions.published',
      'question_versions.courses',
    )
    .distinctOn('questions.id')
    .orderBy([
      'questions.id',
      { column: 'question_versions.created', order: 'desc' },
    ])
    .first()

  query.as('q1')

  const parentQuery = Question.query()
    .select('*')
    .from(query)
    .where({ submitted: true })
    .whereJsonSupersetOf('courses', [{ course }])

  if (status !== '') {
    switch (status) {
      case 'published':
        parentQuery.where({
          published: true,
        })
        break
      case 'submitted':
        parentQuery.where({
          published: false,
        })
        break
      default:
        break
    }
  }

  const data = await parentQuery

  let counts
  switch (selectedCourse.value) {
    case 'ngss':
      counts = data
        .map(q => q.courses)
        .flat()
        .map(c => c.units)
        .flat()
        .reduce((acc, { coreIdea, practice, crosscuttingConcept }) => {
          if (coreIdea) {
            const existing = acc.find(item => item.value === coreIdea)
            if (existing) {
              existing.count += 1
            } else {
              acc.push({ value: coreIdea, count: 1, type: 'coreIdea' })
            }
          }
          if (practice) {
            const existing = acc.find(item => item.value === practice)
            if (existing) {
              existing.count += 1
            } else {
              acc.push({ value: practice, count: 1, type: 'practice' })
            }
          }
          if (crosscuttingConcept) {
            const existing = acc.find(
              item => item.value === crosscuttingConcept,
            )
            if (existing) {
              existing.count += 1
            } else {
              acc.push({
                value: crosscuttingConcept,
                count: 1,
                type: 'crosscuttingConcept',
              })
            }
          }
          return acc
        }, [])

      return counts
    case 'apBiology':
    case 'apEnvironmentalScience':
    case 'biBiology':
    case 'biEnvironmentalScience':
    case 'introBioForMajors':
      counts = data
        .map(q => q.courses)
        .flat()
        .map(c => c.units)
        .flat()
        .reduce((acc, { unit, sciencePractice }) => {
          if (unit) {
            const existing = acc.find(item => item.value === unit)
            if (existing) {
              existing.count += 1
            } else {
              acc.push({ value: unit, count: 1 })
            }
          }
          if (sciencePractice) {
            const existing = acc.find(item => item.value === sciencePractice)
            if (existing) {
              existing.count += 1
            } else {
              acc.push({ value: sciencePractice, count: 1 })
            }
          }
          return acc
        }, [])

      return counts
    default:
      return []
  }
}

const getCourseTopicStats = async (unit, status = '') => {
  const query = Question.query()
    .leftJoin(
      'question_versions',
      'questions.id',
      'question_versions.question_id',
    )
    .select(
      'questions.id',
      'question_versions.submitted',
      'question_versions.published',
      'question_versions.courses',
    )
    .distinctOn('questions.id')
    .orderBy([
      'questions.id',
      { column: 'question_versions.created', order: 'desc' },
    ])
    .first()

  query.as('q1')

  const parentQuery = Question.query()
    .select('*')
    .from(query)
    .where({ submitted: true })
    .whereJsonSupersetOf('courses', [
      {
        units: [
          {
            unit,
          },
        ],
      },
    ])

  if (status !== '') {
    switch (status) {
      case 'published':
        parentQuery.where({
          published: true,
        })
        break
      case 'submitted':
        parentQuery.where({
          published: false,
        })
        break
      default:
        break
    }
  }

  const data = await parentQuery

  const counts = data
    .map(q => q.courses)
    .flat()
    .map(c => c.units)
    .flat()
    .reduce((acc, { courseTopic }) => {
      if (courseTopic) {
        // if (selectedCourse.units.findIndex(s => s.courseId === cid) !== -1) {
        const existing = acc.find(item => item.value === courseTopic)
        if (existing) {
          existing.count += 1
        } else {
          acc.push({ value: courseTopic, count: 1 })
        }
        return acc
        // }
        // return acc
      }
      return acc
    }, [])

  return counts
}

const getLearningObjectivesStats = async (topic, status = '') => {
  const query = Question.query()
    .leftJoin(
      'question_versions',
      'questions.id',
      'question_versions.question_id',
    )
    .select(
      'questions.id',
      'question_versions.submitted',
      'question_versions.published',
      'question_versions.courses',
    )
    .distinctOn('questions.id')
    .orderBy([
      'questions.id',
      { column: 'question_versions.created', order: 'desc' },
    ])
    .first()

  query.as('q1')

  const parentQuery = Question.query()
    .select('*')
    .from(query)
    .where({ submitted: true })
    .whereJsonSupersetOf('courses', [
      {
        units: [
          {
            courseTopic: topic,
          },
        ],
      },
    ])

  if (status !== '') {
    switch (status) {
      case 'published':
        parentQuery.where({
          published: true,
        })
        break
      case 'submitted':
        parentQuery.where({
          published: false,
        })
        break
      default:
        break
    }
  }

  const data = await parentQuery

  const counts = data
    .map(q => q.courses)
    .flat()
    .map(c => c.units)
    .flat()
    .reduce((acc, { learningObjective }) => {
      if (learningObjective) {
        const existing = acc.find(item => item.value === learningObjective)
        if (existing) {
          existing.count += 1
        } else {
          acc.push({ value: learningObjective, count: 1 })
        }
        return acc
      }
      return acc
    }, [])

  return counts
}

const getEssentialKnowledgeStats = async (lo, status = '') => {
  const query = Question.query()
    .leftJoin(
      'question_versions',
      'questions.id',
      'question_versions.question_id',
    )
    .select(
      'questions.id',
      'question_versions.submitted',
      'question_versions.published',
      'question_versions.courses',
    )
    .distinctOn('questions.id')
    .orderBy([
      'questions.id',
      { column: 'question_versions.created', order: 'desc' },
    ])
    .first()

  query.as('q1')

  const parentQuery = Question.query()
    .select('*')
    .from(query)
    .where({ submitted: true })
    .whereJsonSupersetOf('courses', [
      {
        units: [
          {
            learningObjective: lo,
          },
        ],
      },
    ])

  if (status !== '') {
    switch (status) {
      case 'published':
        parentQuery.where({
          published: true,
        })
        break
      case 'submitted':
        parentQuery.where({
          published: false,
        })
        break
      default:
        break
    }
  }

  const data = await parentQuery

  const counts = data
    .map(q => q.courses)
    .flat()
    .map(c => c.units)
    .flat()
    .reduce((acc, { essentialKnowledge }) => {
      if (essentialKnowledge) {
        const existing = acc.find(item => item.value === essentialKnowledge)
        if (existing) {
          existing.count += 1
        } else {
          acc.push({ value: essentialKnowledge, count: 1 })
        }
        return acc
      }
      return acc
    }, [])

  return counts
}

const getIbObjectivesStats = async (topic, status = '') => {
  const query = Question.query()
    .leftJoin(
      'question_versions',
      'questions.id',
      'question_versions.question_id',
    )
    .select(
      'questions.id',
      'question_versions.submitted',
      'question_versions.published',
      'question_versions.courses',
    )
    .distinctOn('questions.id')
    .orderBy([
      'questions.id',
      { column: 'question_versions.created', order: 'desc' },
    ])
    .first()

  query.as('q1')

  const parentQuery = Question.query()
    .select('*')
    .from(query)
    .where({ submitted: true })
    .whereJsonSupersetOf('courses', [
      {
        units: [
          {
            courseTopic: topic,
          },
        ],
      },
    ])

  if (status !== '') {
    switch (status) {
      case 'published':
        parentQuery.where({
          published: true,
        })
        break
      case 'submitted':
        parentQuery.where({
          published: false,
        })
        break
      default:
        break
    }
  }

  const data = await parentQuery

  const counts = data
    .map(q => q.courses)
    .flat()
    .map(c => c.units)
    .flat()
    .reduce((acc, { application, skill, understanding }) => {
      if (application) {
        const existing = acc.find(item => item.value === application)
        if (existing) {
          existing.count += 1
        } else {
          acc.push({
            value: application,
            count: 1,
            type: 'application',
          })
        }
      }
      if (skill) {
        const existing = acc.find(item => item.value === skill)
        if (existing) {
          existing.count += 1
        } else {
          acc.push({
            value: skill,
            count: 1,
            type: 'skill',
          })
        }
      }
      if (understanding) {
        const existing = acc.find(item => item.value === understanding)
        if (existing) {
          existing.count += 1
        } else {
          acc.push({
            value: understanding,
            count: 1,
            type: 'understanding',
          })
        }
      }
      return acc
    }, [])

  return counts
}

const getAamcConceptStats = async (status = '') => {
  const metadata = await getMetadataOptimized()
  const course = metadata.frameworks.find(c => c.value === 'introBioForMajors')

  const query = Question.query()
    .leftJoin(
      'question_versions',
      'questions.id',
      'question_versions.question_id',
    )
    .select(
      'questions.id',
      'question_versions.submitted',
      'question_versions.published',
      'question_versions.courses',
    )
    .distinctOn('questions.id')
    .orderBy([
      'questions.id',
      { column: 'question_versions.created', order: 'desc' },
    ])
    .first()

  query.as('q1')

  const parentQuery = Question.query()
    .select('*')
    .from(query)
    .where({ submitted: true })
    .whereJsonSupersetOf('courses', [{ course: course.id }])

  if (status !== '') {
    switch (status) {
      case 'published':
        parentQuery.where({
          published: true,
        })
        break
      case 'submitted':
        parentQuery.where({
          published: false,
        })
        break
      default:
        break
    }
  }

  const data = await parentQuery

  const counts = data
    .map(q => q.courses)
    .flat()
    .map(c => c.units)
    .flat()
    .reduce((acc, { concept }) => {
      if (concept) {
        const existing = acc.find(item => item.value === concept)
        if (existing) {
          existing.count += 1
        } else {
          acc.push({
            value: concept,
            count: 1,
            type: 'concept',
          })
        }
      }
      return acc
    }, [])

  return counts
}

const getAamcCategoryStats = async (concept, status = '') => {
  const query = Question.query()
    .leftJoin(
      'question_versions',
      'questions.id',
      'question_versions.question_id',
    )
    .select(
      'questions.id',
      'question_versions.submitted',
      'question_versions.published',
      'question_versions.courses',
    )
    .distinctOn('questions.id')
    .orderBy([
      'questions.id',
      { column: 'question_versions.created', order: 'desc' },
    ])
    .first()

  query.as('q1')

  const parentQuery = Question.query()
    .select('*')
    .from(query)
    .where({ submitted: true })
    .whereJsonSupersetOf('courses', [
      {
        units: [
          {
            concept,
          },
        ],
      },
    ])

  if (status !== '') {
    switch (status) {
      case 'published':
        parentQuery.where({
          published: true,
        })
        break
      case 'submitted':
        parentQuery.where({
          published: false,
        })
        break
      default:
        break
    }
  }

  const data = await parentQuery

  const counts = data
    .map(q => q.courses)
    .flat()
    .map(c => c.units)
    .flat()
    .reduce((acc, { category }) => {
      if (category) {
        const existing = acc.find(item => item.value === category)
        if (existing) {
          existing.count += 1
        } else {
          acc.push({
            value: category,
            count: 1,
            type: 'category',
          })
        }
      }
      return acc
    }, [])

  return counts
}

const getCoreConceptsStats = async status => {
  const metadata = await getMetadataOptimized()
  const course = metadata.frameworks.find(c => c.value === 'introBioForMajors')

  const query = Question.query()
    .leftJoin(
      'question_versions',
      'questions.id',
      'question_versions.question_id',
    )
    .select(
      'questions.id',
      'question_versions.submitted',
      'question_versions.published',
      'question_versions.courses',
    )
    .distinctOn('questions.id')
    .orderBy([
      'questions.id',
      { column: 'question_versions.created', order: 'desc' },
    ])
    .first()

  query.as('q1')

  const parentQuery = Question.query()
    .select('*')
    .from(query)
    .where({ submitted: true })
    .whereJsonSupersetOf('courses', [{ course: course.id }])

  if (status !== '') {
    switch (status) {
      case 'published':
        parentQuery.where({
          published: true,
        })
        break
      case 'submitted':
        parentQuery.where({
          published: false,
        })
        break
      default:
        break
    }
  }

  const data = await parentQuery

  const counts = data
    .map(q => q.courses)
    .flat()
    .map(c => c.units)
    .flat()
    .reduce((acc, { coreConcept }) => {
      if (coreConcept) {
        const existing = acc.find(item => item.value === coreConcept)
        if (existing) {
          existing.count += 1
        } else {
          acc.push({
            value: coreConcept,
            count: 1,
            type: 'coreConcept',
          })
        }
      }
      return acc
    }, [])

  return counts
}

const getSubdisciplineStats = async (coreConcept, status = '') => {
  const query = Question.query()
    .leftJoin(
      'question_versions',
      'questions.id',
      'question_versions.question_id',
    )
    .select(
      'questions.id',
      'question_versions.submitted',
      'question_versions.published',
      'question_versions.courses',
    )
    .distinctOn('questions.id')
    .orderBy([
      'questions.id',
      { column: 'question_versions.created', order: 'desc' },
    ])
    .first()

  query.as('q1')

  const parentQuery = Question.query()
    .select('*')
    .from(query)
    .where({ submitted: true })
    .whereJsonSupersetOf('courses', [
      {
        units: [
          {
            coreConcept,
          },
        ],
      },
    ])

  if (status !== '') {
    switch (status) {
      case 'published':
        parentQuery.where({
          published: true,
        })
        break
      case 'submitted':
        parentQuery.where({
          published: false,
        })
        break
      default:
        break
    }
  }

  const data = await parentQuery

  const counts = data
    .map(q => q.courses)
    .flat()
    .map(c => c.units)
    .flat()
    .reduce((acc, { subdiscipline }) => {
      if (subdiscipline) {
        const existing = acc.find(item => item.value === subdiscipline)
        if (existing) {
          existing.count += 1
        } else {
          acc.push({
            value: subdiscipline,
            count: 1,
            type: 'subdiscipline',
          })
        }
      }
      return acc
    }, [])

  return counts
}

const getSubdisciplineStatementStats = async (subdiscipline, status = '') => {
  const query = Question.query()
    .leftJoin(
      'question_versions',
      'questions.id',
      'question_versions.question_id',
    )
    .select(
      'questions.id',
      'question_versions.submitted',
      'question_versions.published',
      'question_versions.courses',
    )
    .distinctOn('questions.id')
    .orderBy([
      'questions.id',
      { column: 'question_versions.created', order: 'desc' },
    ])
    .first()

  query.as('q1')

  const parentQuery = Question.query()
    .select('*')
    .from(query)
    .where({ submitted: true })
    .whereJsonSupersetOf('courses', [
      {
        units: [
          {
            subdiscipline,
          },
        ],
      },
    ])

  if (status !== '') {
    switch (status) {
      case 'published':
        parentQuery.where({
          published: true,
        })
        break
      case 'submitted':
        parentQuery.where({
          published: false,
        })
        break
      default:
        break
    }
  }

  const data = await parentQuery

  const counts = data
    .map(q => q.courses)
    .flat()
    .map(c => c.units)
    .flat()
    .reduce((acc, { subdisciplineStatement }) => {
      if (subdisciplineStatement) {
        const existing = acc.find(item => item.value === subdisciplineStatement)
        if (existing) {
          existing.count += 1
        } else {
          acc.push({
            value: subdisciplineStatement,
            count: 1,
            type: 'subdisciplineStatement',
          })
        }
      }
      return acc
    }, [])

  return counts
}

const getCoreCompetencesStats = async status => {
  const metadata = await getMetadataOptimized()
  const course = metadata.frameworks.find(c => c.value === 'introBioForMajors')

  const query = Question.query()
    .leftJoin(
      'question_versions',
      'questions.id',
      'question_versions.question_id',
    )
    .select(
      'questions.id',
      'question_versions.submitted',
      'question_versions.published',
      'question_versions.courses',
    )
    .distinctOn('questions.id')
    .orderBy([
      'questions.id',
      { column: 'question_versions.created', order: 'desc' },
    ])
    .first()

  query.as('q1')

  const parentQuery = Question.query()
    .select('*')
    .from(query)
    .where({ submitted: true })
    .whereJsonSupersetOf('courses', [{ course: course.id }])

  if (status !== '') {
    switch (status) {
      case 'published':
        parentQuery.where({
          published: true,
        })
        break
      case 'submitted':
        parentQuery.where({
          published: false,
        })
        break
      default:
        break
    }
  }

  const data = await parentQuery

  const counts = data
    .map(q => q.courses)
    .flat()
    .map(c => c.units)
    .flat()
    .reduce((acc, { coreCompetence }) => {
      if (coreCompetence) {
        const existing = acc.find(item => item.value === coreCompetence)
        if (existing) {
          existing.count += 1
        } else {
          acc.push({
            value: coreCompetence,
            count: 1,
            type: 'coreCompetence',
          })
        }
      }
      return acc
    }, [])

  return counts
}

const getSubcompetenceStats = async (coreCompetence, status = '') => {
  const query = Question.query()
    .leftJoin(
      'question_versions',
      'questions.id',
      'question_versions.question_id',
    )
    .select(
      'questions.id',
      'question_versions.submitted',
      'question_versions.published',
      'question_versions.courses',
    )
    .distinctOn('questions.id')
    .orderBy([
      'questions.id',
      { column: 'question_versions.created', order: 'desc' },
    ])
    .first()

  query.as('q1')

  const parentQuery = Question.query()
    .select('*')
    .from(query)
    .where({ submitted: true })
    .whereJsonSupersetOf('courses', [
      {
        units: [
          {
            coreCompetence,
          },
        ],
      },
    ])

  if (status !== '') {
    switch (status) {
      case 'published':
        parentQuery.where({
          published: true,
        })
        break
      case 'submitted':
        parentQuery.where({
          published: false,
        })
        break
      default:
        break
    }
  }

  const data = await parentQuery

  const counts = data
    .map(q => q.courses)
    .flat()
    .map(c => c.units)
    .flat()
    .reduce((acc, { subcompetence }) => {
      if (subcompetence) {
        const existing = acc.find(item => item.value === subcompetence)
        if (existing) {
          existing.count += 1
        } else {
          acc.push({
            value: subcompetence,
            count: 1,
            type: 'subcompetence',
          })
        }
      }
      return acc
    }, [])

  return counts
}

const getSubcompetenceStatementStats = async (subcompetence, status = '') => {
  const query = Question.query()
    .leftJoin(
      'question_versions',
      'questions.id',
      'question_versions.question_id',
    )
    .select(
      'questions.id',
      'question_versions.submitted',
      'question_versions.published',
      'question_versions.courses',
    )
    .distinctOn('questions.id')
    .orderBy([
      'questions.id',
      { column: 'question_versions.created', order: 'desc' },
    ])
    .first()

  query.as('q1')

  const parentQuery = Question.query()
    .select('*')
    .from(query)
    .where({ submitted: true })
    .whereJsonSupersetOf('courses', [
      {
        units: [
          {
            subcompetence,
          },
        ],
      },
    ])

  if (status !== '') {
    switch (status) {
      case 'published':
        parentQuery.where({
          published: true,
        })
        break
      case 'submitted':
        parentQuery.where({
          published: false,
        })
        break
      default:
        break
    }
  }

  const data = await parentQuery

  const counts = data
    .map(q => q.courses)
    .flat()
    .map(c => c.units)
    .flat()
    .reduce((acc, { subcompetenceStatement }) => {
      if (subcompetenceStatement) {
        const existing = acc.find(item => item.value === subcompetenceStatement)
        if (existing) {
          existing.count += 1
        } else {
          acc.push({
            value: subcompetenceStatement,
            count: 1,
            type: 'subcompetenceStatement',
          })
        }
      }
      return acc
    }, [])

  return counts
}

module.exports = {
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
  getCoreConceptsStats,
  getSubdisciplineStats,
  getSubdisciplineStatementStats,
  getCoreCompetencesStats,
  getSubcompetenceStats,
  getSubcompetenceStatementStats,
}
