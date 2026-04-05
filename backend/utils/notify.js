const Notification = require("../models/Notification");

const sendNotification = async (userId, message, type) => {
  await Notification.create({
    userId,
    message,
    type
  });
};

module.exports = sendNotification;   