'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Organisation extends Model {
    static associate(models) {
      // USER → many users belong to one organisation
      Organisation.hasMany(models.User, {
        foreignKey: 'organisation_id'
      });

      // EMPLOYEE → many employees belong to one organisation
      Organisation.hasMany(models.Employee, {
        foreignKey: 'organisation_id'
      });

      // TEAM → many teams belong to one organisation
      Organisation.hasMany(models.Team, {
        foreignKey: 'organisation_id'
      });

      // LOGS → organisation has many logs
      Organisation.hasMany(models.Log, {
        foreignKey: 'organisation_id'
      });
    }
  }

  Organisation.init(
    {
      name: DataTypes.STRING
    },
    {
      sequelize,
      modelName: 'Organisation',
    }
  );

  return Organisation;
};
