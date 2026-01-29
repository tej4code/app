import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database";

class UsageRecord extends Model {
  public id!: number;
  public userId!: number;
  public action!: string;
  public usedUnits!: number;
  public createdAt!: Date;
}

UsageRecord.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    action: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    usedUnits: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: "usage_records",
  },
);

export default UsageRecord;
