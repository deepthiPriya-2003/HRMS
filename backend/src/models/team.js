'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Team extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Team.belongsTo(models.Organisation, { foreignKey: "organisationId" });
  Team.belongsToMany(models.Employee, {
    through: models.EmployeeTeam,
    foreignKey: "teamId"
  });
    }
  }
  Team.init({
    name: DataTypes.STRING,
    description: DataTypes.TEXT,
    organisation_id: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Team',
  });
  return Team;
};