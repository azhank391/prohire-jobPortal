"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      
      User.belongsToMany(models.Job, {
        through: models.SavedJob,
        foreignKey: "userId",
        as: "savedJobs",
      });
      User.hasMany(models.Application, {
        foreignKey: "userId",
        as: "applications",
      });
    }
  }
  User.init(
    {
      firstName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      lastName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
        },
      },
      phone: {
        type: DataTypes.STRING,
        allowNull: true,
        // validate: {
        //   is: /^[0-9]+$/i, // Only allows numbers
        //   len: [10, 15], // Length between 10 and 15 characters
        // },
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          len: [6, 100],
        },
      },
      role: {
          type: DataTypes.STRING,
          allowNull: false,
          defaultValue: "User", // Default role is 'User'
        },
    },
    {
      sequelize,
      modelName: "User",
    }
  );
  return User;
};
