import { EntitySchema } from "typeorm";

const User = new EntitySchema({
    name: "User",
    tableName: "user",
    columns: {
        id: {
            type: Number,
            primary: true,
            generated: true,
        },
        name: {
            type: String,
        },
        email: {
            type: String,
            unique: true,
        },
        password: {
            type: String,
        },
        role: {
            type: String,
        },
        phone: {
            type: String,
        },
        city: {
            type: String,
        },
        country: {
            type: String,
        },
    },
});

export default User;
