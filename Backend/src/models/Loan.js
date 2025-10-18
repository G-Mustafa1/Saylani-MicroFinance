const mongoose = require("mongoose");
const { Schema } = mongoose;

const loanSchema = new Schema(
    {
        user_id: {
            type : mongoose.Schema.Types.ObjectId,
            ref : 'User',
            required : true
        },
        category: {
            type : String,
            required : true,
            trim : true
        },
        subcategory: {
            type : String,
            required : true,
            trim : true
        },
        amount: {
            type : Number,
            required : true,
            trim : true
        },
        period: {
            type : Number,
            required : true,
            trim : true
        },
        status: {
            type: String,
            enum: ["Pending", "Approved", "Rejected", "Completed"],
            default: "Pending"
        },
        createdAt : {
            type : Date,
            default : Date.now
        }
    },
    {
        collection: 'loans',
        timestamps: true
    }
)

const Loan = mongoose.model('Loan', loanSchema);

module.exports = {
    Loan
}