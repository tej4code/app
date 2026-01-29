import User from "./User";
import Plan from "./Plan";
import Subscription from "./Subscription";
import UsageRecord from "./UsageRecord";

User.hasOne(Subscription, { foreignKey: "userId", as: "subscription" });
Subscription.belongsTo(User, { foreignKey: "userId" });

Plan.hasMany(Subscription, { foreignKey: "planId" });
Subscription.belongsTo(Plan, { foreignKey: "planId", as: "plan" });

User.hasMany(UsageRecord, { foreignKey: "userId", as: "usageRecords" });
UsageRecord.belongsTo(User, { foreignKey: "userId" });

export { User, Plan, Subscription, UsageRecord };
