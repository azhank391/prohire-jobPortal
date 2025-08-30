"use strict";
const bcrypt = require("bcryptjs");
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Employer extends Model {
    static associate(models) {
      // Define associations here
      Employer.hasMany(models.Job, {
        foreignKey: "employerId",
        as: "jobs",
      });
      // Employer.hasMany(models.Application, {
      //   foreignKey: "employerId",
      //   as: "receivedApplications",
      // });
    }

    // Instance method to check password
    async validatePassword(password) {
      return await bcrypt.compare(password, this.password);
    }

    // Instance method to get employer without password
    toJSON() {
      const employer = { ...this.get() };
      delete employer.password;
      return employer;
    }
  }
  Employer.init(
    {
      companyName: { type: DataTypes.STRING, allowNull: false },
      companyEmail: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
        },
      },
      industry: { type: DataTypes.STRING, allowNull: false },
      companySize: { type: DataTypes.STRING, allowNull: false },
      website: {
        type: DataTypes.STRING,
        allowNull: true,
        validate: {
          isUrl: true,
        },
      },
      phoneNumber: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          is: /^[0-9]+$/i, // Only allows numbers
          len: [10, 15], // Length between 10 and 15 characters
        },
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
        defaultValue: "employer",
      },
      companyDescription: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "Employer",
      tableName: "employers",
      hooks: {
        // Hash password before creating
        beforeCreate: async (employer) => {
          if (employer.password) {
            const salt = await bcrypt.genSalt(12);
            employer.password = await bcrypt.hash(employer.password, salt);
          }
        },
        // Hash password before updating
        beforeUpdate: async (employer) => {
          if (employer.changed("password")) {
            const salt = await bcrypt.genSalt(12);
            employer.password = await bcrypt.hash(employer.password, salt);
          }
        },
      },
    }
  );
  return Employer;
};
