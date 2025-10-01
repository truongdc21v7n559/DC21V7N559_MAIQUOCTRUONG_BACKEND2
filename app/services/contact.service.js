class ContactService {
    constructor(client) {
        this.Contact = client.db().collection("contacts");
    }

    async find(filter) {
        const cursor = await this.Contact.find(filter);
        return await cursor.toArray();
    }

    async findById(id) {
        return await this.Contact.findOne({ _id: new ObjectId(id) });
    }

    async create(data) {
        const result = await this.Contact.insertOne(data);
        return result.ops[0]; // hoặc result.insertedId
    }

    async update(id, data) {
        const result = await this.Contact.updateOne(
            { _id: new ObjectId(id) },
            { $set: data }
        );
        return result.modifiedCount;
    }

    async delete(id) {
        const result = await this.Contact.deleteOne({ _id: new ObjectId(id) });
        return result.deletedCount;
    }

    async deleteAll() {
        const result = await this.Contact.deleteMany({});
        return result.deletedCount;
    }

    async findAllFavorite() {
        return await this.Contact.find({ favorite: true }).toArray();
    }
}

module.exports = ContactService;
