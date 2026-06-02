import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('project_db', 'root', '', {
  host: process.env.DB_HOST || 'localhost',
  port: 3306,
  dialect: 'mysql',
  logging: false,
});

console.log('Project Service DB_HOST:', process.env.DB_HOST);

export default sequelize;
