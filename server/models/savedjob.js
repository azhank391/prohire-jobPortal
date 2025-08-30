'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class SavedJob extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      SavedJob.belongsTo(models.User, { foreignKey: 'userId' });
      SavedJob.belongsTo(models.Job, { foreignKey: 'jobId' });
    }
  }
  SavedJob.init({
    userId: DataTypes.INTEGER,
    jobId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'SavedJob',
  });
  return SavedJob;
};