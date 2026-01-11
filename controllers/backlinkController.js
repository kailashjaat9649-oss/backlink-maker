const automation = require("../services/automation");

exports.createBacklinks = async (req, res) => {
    let { url, type } = req.body;

    const result = await automation.generate(url, type);

    res.json(result);
};
