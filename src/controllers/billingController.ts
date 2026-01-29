import { Request, Response } from "express";
import { UsageRecord, Subscription, Plan } from "../models";
import { Op } from "sequelize";

export const recordUsage = async (
  req: Request,
  res: Response,
): Promise<any> => {
  try {
    const { userId, action, usedUnits } = req.body;

    if (!userId || !action || usedUnits === undefined) {
      return res.status(400).json({ error: "Missing required fields: userId, action, usedUnits" });
    }

    const usage = await UsageRecord.create({
      userId,
      action,
      usedUnits,
    });

    return res.status(201).json(usage);
  } catch (error) {
  
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const getCurrentUsage = async (
  req: Request,
  res: Response,
): Promise<any> => {
  try {
    const userId = parseInt(req.params.id as string);

    if (isNaN(userId)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfNextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);

    const subscription = await Subscription.findOne({
      where: { userId, isActive: true },
      include: [{ model: Plan, as: "plan" }],
    });

    if (!subscription) {
      return res
        .status(404)
        .json({ error: "No active subscription found for user" });
    }


    const plan = (subscription as any).plan;

    if (!plan) {
      return res
        .status(500)
        .json({ error: "Subscription data corrupted: missing plan details" });
    }

    const usageRecords = await UsageRecord.findAll({
      where: {
        userId,
        createdAt: {
          [Op.gte]: startOfMonth,
          [Op.lt]: startOfNextMonth,
        },
      },
    });

    const totalUnitsUsed: number = usageRecords.reduce(
      (sum, record) => sum + record.usedUnits,
      0,
    );
    const remainingUnits = Math.max(0, plan.monthlyQuota - totalUnitsUsed);

    return res.json({
      totalUnitsUsed,
      remainingUnits,
      activePlan: {
        name: plan.name,
        monthlyQuota: plan.monthlyQuota,
        extraChargePerUnit: parseFloat(plan.extraChargePerUnit),
      },
    });
  } catch (error) {
  
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const getBillingSummary = async (
  req: Request,
  res: Response,
): Promise<any> => {
  try {
    const userId = parseInt(req.params.id as string);

    if (isNaN(userId)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfNextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);

    const subscription = await Subscription.findOne({
      where: { userId, isActive: true },
      include: [{ model: Plan, as: "plan" }],
    });

    if (!subscription) {
      return res
        .status(404)
        .json({ error: "No active subscription found for user" });
    }

    const plan = (subscription as any).plan;

    if (!plan) {
      return res
        .status(500)
        .json({ error: "Subscription data corrupted: missing plan details" });
    }

    const usageRecords = await UsageRecord.findAll({
      where: {
        userId,
        createdAt: {
          [Op.gte]: startOfMonth,
          [Op.lt]: startOfNextMonth,
        },
      },
    });

    const totalUsage: number = usageRecords.reduce(
      (sum, record) => sum + record.usedUnits,
      0,
    );

    let extraUnits = 0;
    let extraCharges = 0.0;
    const quota = plan.monthlyQuota;
    const chargePerUnit = parseFloat(plan.extraChargePerUnit);

    if (totalUsage > quota) {
      extraUnits = totalUsage - quota;
      extraCharges = extraUnits * chargePerUnit;
    }

    return res.json({
      totalUsage,
      planQuota: quota,
      extraUnits,
      extraCharges: parseFloat(extraCharges.toFixed(2)),
      activePlan: {
        name: plan.name,
        monthlyQuota: quota,
        extraChargePerUnit: chargePerUnit,
      },
    });
  } catch (error) {

    return res.status(500).json({ error: "Internal server error" });
  }
};
