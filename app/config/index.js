const config = {
    app: {
        port: process.env.PORT || 3000,  // cổng server
    },
    db: {
        // Thay URI dưới bằng URI MongoDB của bạn
        uri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/contactbook",
    },
};

module.exports = config;
