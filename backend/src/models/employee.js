'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Employee extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Employee.belongsTo(models.User, { foreignKey: "userId" });
  Employee.belongsTo(models.Organisation, { foreignKey: "organisationId" });
  Employee.belongsToMany(models.Team, {
    through: models.EmployeeTeam,
    foreignKey: "employeeId"
  });
  Employee.hasMany(models.Log, { foreignKey: "employeeId" });
    }
  }
  Employee.init({
    first_name: DataTypes.STRING,
    last_name: DataTypes.STRING,
    email: DataTypes.STRING,
    phone: DataTypes.STRING,
    organisation_id: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Employee',
  });
  return Employee;
};