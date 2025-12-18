const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const RateLimit = sequelize.define("RateLimit", {
  userId: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  ip: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  timestamps: true,
});

module.exports = RateLimit;
