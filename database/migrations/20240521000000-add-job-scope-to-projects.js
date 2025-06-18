'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('projects', 'job_scope', {
      type: Sequelize.STRING,
      allowNull: true,
      defaultValue: 'project,task,invoice,activity,member'
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('projects', 'job_scope');
  }
};
