const mongoose = require("mongoose");
const { Schema } = mongoose;

const guarantorSchema = new Schema(
    {
        loan_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Loan',
            required: true
        },
        guarantor1: {
            name: String,
            email: String,
            location: String,
            cnic: String,
        },
        guarantor2: {
            name: String,
            email: String,
            location: String,
            cnic: String,
        },
    },
    {
        collection: 'guarantors',
        timestamps: true
    }
)

const Guarantor = mongoose.model('Guarantor', guarantorSchema);

module.exports = {
    Guarantor
}