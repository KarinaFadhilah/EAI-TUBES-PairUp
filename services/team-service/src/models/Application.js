import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Application = sequelize.define('Application', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  teamId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  type: {
    type: DataTypes.STRING, // 'APPLICATION' (from student) or 'INVITATION' (from leader)
    allowNull: false,
    defaultValue: 'APPLICATION',
  },
  status: {
    type: DataTypes.STRING, // 'PENDING', 'ACCEPTED', 'DECLINED'
    allowNull: false,
    defaultValue: 'PENDING',
  },
}, {
  timestamps: true,
});

export default Application;
