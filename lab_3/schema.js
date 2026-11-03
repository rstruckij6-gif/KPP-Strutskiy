export const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Movie {
    id: ID!
    title: String!
    genre: String!
    duration: Int!
    showtime: String!
    description: String!
    owner: User!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type Query {
    users: [User!]!
    me: User
    movies: [Movie!]!
  }

  type Mutation {
    register(
      name: String!
      email: String!
      password: String!
    ): AuthPayload!

    login(
      email: String!
      password: String!
    ): AuthPayload!

    createMovie(
      title: String!
      genre: String!
      duration: Int!
      showtime: String!
      description: String!
    ): Movie!

    deleteMovie(id: ID!): Boolean!
  }
`;
