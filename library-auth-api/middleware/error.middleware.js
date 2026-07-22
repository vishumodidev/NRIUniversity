const errorHandeler = (err, req, res, next) => {
    console.log(err);

    res.status(500).json({ success: false, message: err.message || "internat server Error" })

};

module.exports = errorHandeler;