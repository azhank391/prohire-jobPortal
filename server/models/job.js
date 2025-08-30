"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Job extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Job.belongsToMany(models.User,{
        through: models.SavedJob,
        foreignKey: "jobId",
        as: "savedByUsers",
      })
      Job.belongsTo(models.Employer, {
        foreignKey:'employerId',
        as: "employer",
      });
      Job.hasMany(models.Application, {
        foreignKey: 'jobId',
        as: "applications",
      });
      // Job.belongsTo(models.User, {
      //   foreignKey: "userId",
      //   as: "user",
      // });
    } //foreign key
  }

  Job.init(
    {
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      location: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      type: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      tags: {
        type: DataTypes.JSON,
        allowNull: false,
      },
      rating: {
        type: DataTypes.DECIMAL(2, 1),
      },
      company: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      jobLocation: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      salary: {
        type: DataTypes.STRING,
      },
      time: {
        type: DataTypes.STRING,
      },
      posted: {
        type: DataTypes.STRING,
      },
      featured: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      jobDescription: {
        type: DataTypes.JSON,
        allowNull: false,
      },
      jobRequirements: {
        type: DataTypes.JSON,
        allowNull: false,
      },
      jobResponsibilities: {
        type: DataTypes.JSON,
        allowNull: false,
      },
      jobBenefits: {
        type: DataTypes.JSON,
        allowNull: false,
      },
      hot: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      // userId: {
      //   type: DataTypes.INTEGER,
      //   allowNull: true,
      // },
      employerId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "employers", // table name
          key: "id",
        },
      },
    },
    {
      sequelize,
      modelName: "Job",
      underscored:false, // Use camelCase for column names
    }
  );
  return Job;
};
