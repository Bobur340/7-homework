const { Schema, model } = require("mongoose");

const Author = new Schema(
    {
        full_name: {
            type: String,
            allowNull: [true, "full_name bo‘sh bo‘lishi mumkin emas"],
            minlength: [3, "full_name kamida 3 ta harfdan iborat bo‘lishi kerak"],
            set: (value) => value.trim().toLowerCase(),
            match: [/^[a-zA-Z\s]+$/, "faqatgina harf bo‘lishi kerak"]
        },
        date_of_birth: {
            type: Number,
            allowNull: [true, "date_of_birth bo‘sh bo‘lishi mumkin emas"],
            validate: {
                validator: function (value) {
                    return /^\d{4}$/.test(value);
                },
                message: "tug‘ilgan yil 4 ta raqamdan iborat bo‘lishi kerak"
            }
        },
        date_of_death: {
            type: Number,
            default: 0,
            validate: {
                validator: function (value) {
                    return /^\d{4}$/.test(value);
                },
                message: "vafot yili 4 ta raqamdan iborat bo‘lishi kerak"
            }
        },
        period: {
            type: String,
            allowNull: [true, "period bo‘sh bo‘lishi mumkin emas"],
            enum: {
                values: ["Temuriylar davri", "Jadid adabiyoti", "Sovet davri"],
                message: "{VALUE} bunday davr yo‘q"
            }
        },
        creativity: {
            type: String,
            required: false
        },
        bio: {
            type: String,
            required: false
        },
        photo: {
            type: String,
            required: false,
         
        },
        phone_number: {
            type: String,
            allowNull: [false, "phone_number bo‘sh bo‘lishi mumkin emas"],
            validate: {
                validator: function (value) {
                    // format: +998XXYYYYYY (raqamlar ketma-ket)
                    return /^\+998\d{9}$/.test(value);
                },
                message: "+998 00 000 00 00 formatida bo‘lishi kerak"
            }
        }
    },
    {
        versionKey: false,
        timestamps: true
    }
);

Author.statics.findByfullName = function (value) {
    return this.find({full_name:value})
}

const AuthorSchema = model("Author", Author);
module.exports = AuthorSchema;
