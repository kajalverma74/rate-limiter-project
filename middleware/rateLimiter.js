const RateLimit = require("../models/RequestLog");
const { Op } = require("sequelize");

module.exports = async (req, res, next) => {
  try {
    const userId = req.headers.userid;
    const ip =
      req.headers["x-forwarded-for"]?.split(",")[0] || req.ip;

    if (!userId) {
      return res.status(400).json({ message: "userId header required" });
    }

    const oneMinuteAgo = new Date(Date.now() - 60 * 1000);

    // User limit (5/min)
    const userCount = await RateLimit.count({
      where: {
        userId,
        createdAt: { [Op.gt]: oneMinuteAgo },
      },
    });

    if (userCount >= 5) {
      return res.status(429).json({
        message: "User rate limit exceeded (5 per minute)",
      });
    }

    // IP limit (20/min)
    const ipCount = await RateLimit.count({
      where: {
        ip,
        createdAt: { [Op.gt]: oneMinuteAgo },
      },
    });

    if (ipCount >= 20) {
      return res.status(429).json({
        message: "IP rate limit exceeded (20 per minute)",
      });
    }

    // Save request
    await RateLimit.create({ userId, ip });

    next();
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};
