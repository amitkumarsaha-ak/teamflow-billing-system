import 'dotenv/config';

import knex from 'knex';
import { KNEX_CONNECTION } from './database.constants';

export const databaseProviders = [
  {
    provide: KNEX_CONNECTION,
    useFactory: () => {
      return knex({
        client: 'pg',
        connection: {
          host: process.env.DB_HOST,
          port: Number(process.env.DB_PORT),
          user: process.env.DB_USER,
          password: process.env.DB_PASSWORD,
          database: process.env.DB_NAME,
        },
      });
    },
  },
];