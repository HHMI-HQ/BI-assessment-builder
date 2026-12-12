import { gql } from '@apollo/client'

const GET_TOPICS_STATS = gql`
  query GetTopicsStats($status: String!) {
    getTopicStats(status: $status) {
      value
      count
    }
  }
`

export { GET_TOPICS_STATS }
