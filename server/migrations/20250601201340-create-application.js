'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Applications', {
      // Primary Key
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },

      // Foreign Keys for Associations
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id'
          
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      jobId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Jobs',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      employerId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Employers',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },

      // Application Status
      status: {
        type: Sequelize.ENUM('pending', 'accepted', 'rejected'),
        defaultValue: 'pending',
        allowNull: false
      },

      // Personal Information
      fullName: {
        type: Sequelize.STRING,
        allowNull: false
      },
      email: {
        type: Sequelize.STRING,
        allowNull: false
      },
      phoneNumber: {
        type: Sequelize.STRING,
        allowNull: false
      },

      // Application Materials
      resumeCV: {
        type: Sequelize.STRING,  // Store file path/URL
        allowNull: true
      },
      coverLetter: {
        type: Sequelize.TEXT,
        allowNull: true
      },

      // Professional Profiles
      linkedinProfile: {
        type: Sequelize.STRING,
        allowNull: true
      },
      githubProfile: {
        type: Sequelize.STRING,
        allowNull: true
      },
      portfolioWebsite: {
        type: Sequelize.STRING,
        allowNull: true
      },

      // Additional Information
      earliestStartDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      howDidYouHear: {
        type: Sequelize.STRING,
        allowNull: true
      },
      willingToRelocate: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },

      // Timestamps
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW')
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW')
      }
    });

    // Add indexes for better query performance
    await queryInterface.addIndex('Applications', ['userId']);
    await queryInterface.addIndex('Applications', ['jobId']);
    await queryInterface.addIndex('Applications', ['employerId']);
    await queryInterface.addIndex('Applications', ['status']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Applications');
  }
};