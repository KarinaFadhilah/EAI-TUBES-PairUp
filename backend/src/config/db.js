import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('pairup_db', 'root', '', {
  host: process.env.DB_HOST || 'localhost',
  dialect: 'mysql',
  logging: false, // set to console.log to see SQL queries if needed
});

export default sequelize;
