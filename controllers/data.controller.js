// GET request
exports.getData = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: "Here is your protected data",
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// POST request
exports.postData = async (req, res) => {
  try {
    const { message } = req.body; // client se data lena
    if (!message) {
      return res.status(400).json({ message: "Message is required" });
    }

    // Simple response (database me bhi save kar sakte ho)
    res.status(201).json({
      success: true,
      data: `You sent: ${message}`,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
