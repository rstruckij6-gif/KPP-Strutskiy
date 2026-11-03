import bcrypt from "bcryptjs";
import {
  users,
  movies,
  getNextUserId,
  getNextMovieId
} from "./data.js";
import { createToken } from "./auth.js";

export const resolvers = {
  Query: {
    users: () => users,

    me: (_, __, context) => context.user,

    movies: () => movies
  },

  Mutation: {
    register: async (_, { name, email, password }) => {
      const normalizedEmail = email.trim().toLowerCase();

      const existingUser = users.find(
        user => user.email === normalizedEmail
      );

      if (existingUser) {
        throw new Error("Користувач з таким email вже існує.");
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = {
        id: getNextUserId(),
        name,
        email: normalizedEmail,
        password: hashedPassword
      };

      users.push(user);

      return {
        token: createToken(user),
        user
      };
    },

    login: async (_, { email, password }) => {
      const normalizedEmail = email.trim().toLowerCase();

      const user = users.find(
        user => user.email === normalizedEmail
      );

      if (!user || !(await bcrypt.compare(password, user.password))) {
        throw new Error("Неправильний email або пароль.");
      }

      return {
        token: createToken(user),
        user
      };
    },

    createMovie: (_, args, context) => {
      if (!context.user) {
        throw new Error("Потрібна авторизація.");
      }

      const movie = {
        id: getNextMovieId(),
        title: args.title,
        genre: args.genre,
        duration: args.duration,
        showtime: args.showtime,
        description: args.description,
        owner: context.user
      };

      movies.push(movie);
      return movie;
    },

    deleteMovie: (_, { id }, context) => {
      if (!context.user) {
        throw new Error("Потрібна авторизація.");
      }

      const index = movies.findIndex(movie => movie.id === id);

      if (index === -1) {
        return false;
      }

      if (movies[index].owner.id !== context.user.id) {
        throw new Error("Можна видаляти лише власні фільми.");
      }

      movies.splice(index, 1);
      return true;
    }
  }
};
