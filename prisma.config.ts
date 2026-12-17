// Prisma configuration exported as plain object to avoid internals import errors

const config = {
  datasources: {
    db: {
      url: process.env.DATABASE_URL,
    },
  },
};

export default config;
