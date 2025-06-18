'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.changeColumn('tasks', 'scope', {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: 'project'
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.changeColumn('tasks', 'scope', {
      type: Sequelize.ENUM('project', 'task', 'invoice', 'activity', 'member'),
      allowNull: false,
      defaultValue: 'project'
    });
  }
};
