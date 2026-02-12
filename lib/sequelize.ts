import { Sequelize } from 'sequelize';
import pg from 'pg';

const sequelize = new Sequelize(
    process.env.DB_NAME!,
    process.env.DB_USER!,
    process.env.DB_PASSWORD!,
    {
        host: process.env.DB_HOST,
        dialect: 'postgres',
        dialectModule: pg,
        logging: false, // Set to console.log to see SQL queries
    }
);

export default sequelize;
