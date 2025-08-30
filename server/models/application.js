'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Application extends Model {
    static associate(models) {
      // Define associations
      Application.belongsTo(models.User, {
        foreignKey: 'userId',
        as: 'applicant'
      });
      
      Application.belongsTo(models.Job, {
        foreignKey: 'jobId',
        as: 'job'
      });
      
      Application.belongsTo(models.Employer, {
        foreignKey: 'employerId',
        as: 'employer'
      });
    }
  }

  Application.init({
    // Foreign Keys
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id'
      }
    },
    jobId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Jobs',
        key: 'id'
      }
    },
    employerId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Employers',
        key: 'id'
      }
    },

    // Application Status
    status: {
      type: DataTypes.ENUM('pending', 'accepted', 'rejected'),
      defaultValue: 'pending',
      allowNull: false
    },

    // Personal Information
    fullName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: true
      }
    },
    phoneNumber: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },

    // Application Materials
    resumeCV: {
      type: DataTypes.STRING,
      allowNull: true
    },
    coverLetter: {
      type: DataTypes.TEXT,
      allowNull: true
    },

    // Professional Profiles
    linkedinProfile: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        isUrl: true
      }, set(value) {
    // Convert empty string to null
    this.setDataValue('linkedinProfile', value === '' ? null : value);
  }
    },
    githubProfile: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        isUrl: true
      }, set(value) {
    // Convert empty string to null
    this.setDataValue('githubProfile', value === '' ? null : value);
  }
    },
    portfolioWebsite: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        isUrl: true
      }, set(value) {
    // Convert empty string to null
    this.setDataValue('portfolioWebsite', value === '' ? null : value);
  }
    },

    // Additional Information
    earliestStartDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    howDidYouHear: {
      type: DataTypes.STRING,
      allowNull: true
    },
    willingToRelocate: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }
  }, {
    sequelize,
    modelName: 'Application',
    // Add any hooks if needed
    hooks: {
      beforeCreate: async (application) => {
        // You can add any pre-save hooks here
      }
    }
  });

  return Application;
};