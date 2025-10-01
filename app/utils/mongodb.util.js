const { MongoClient } = require("mongodb");

class MongoDB {
    static client = null;

    static async connect(uri) {
        if (this.client) return this.client; // Dùng lại kết nối nếu đã connect

        this.client = new MongoClient(uri);
        await this.client.connect(); // Kết nối tới MongoDB
        console.log("✅ MongoDB connected successfully!");
        return this.client;
    }
}

module.exports = MongoDB;
