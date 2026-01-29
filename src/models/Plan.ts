import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database";

class Plan extends Model {
  public id!: number;
  public name!: string;
  public monthlyQuota!: number;
  public extraChargePerUnit!: number;
}

Plan.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    monthlyQuota: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    extraChargePerUnit: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "plans",
  },
);

export default Plan;
