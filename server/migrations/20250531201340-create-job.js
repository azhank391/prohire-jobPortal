"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Jobs", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      title: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      location: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      type: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      tags: {
        type: Sequelize.JSON,
        allowNull: false,
      },
      rating: {
        type: Sequelize.DECIMAL(2, 1),
      },
      company: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      jobLocation: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      salary: {
        type: Sequelize.STRING,
      },
      time: {
        type: Sequelize.STRING,
      },
      posted: {
        type: Sequelize.STRING,
      },
      featured: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      jobDescription: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      jobRequirements: {
        type: Sequelize.JSON,
        allowNull: false,
      },
      jobResponsibilities: {
        type: Sequelize.JSON,
        allowNull: false,
      },
      jobBenefits: {
        type: Sequelize.JSON,
        allowNull: false,
      },
      hot: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      employerId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "employers", // Table name (not model name)
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      // userId: {
      //   type: Sequelize.INTEGER,
      //   allowNull: true,
      //   references: {
      //     model: "users", // Table name (not model name)
      //     key: "id",
      //   },
      //   onUpdate: "CASCADE",
      //   onDelete: "CASCADE",
      // },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn("NOW"),
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn("NOW"),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("Jobs");
  },
};
