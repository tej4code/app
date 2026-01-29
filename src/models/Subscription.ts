import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database";

class Subscription extends Model {
  public id!: number;
  public userId!: number;
  public planId!: number;
  public startDate!: string;
  public isActive!: boolean;
}

Subscription.init(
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
    planId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    startDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    sequelize,
    tableName: "subscriptions",
  },
);

export default Subscription;
