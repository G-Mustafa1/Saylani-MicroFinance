const mongoose = require("mongoose");
const { Schema } = mongoose;

const appointmentSchema = new Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        loanId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Loan",
            required: true
        },
        token: String,
        date: Date,
        time: String,
        office: String,
    },
    {
        collection: "appointments",
        timestamps: true
    }
)

const Appointment = mongoose.model("Appointment", appointmentSchema);

module.exports = {
    Appointment
}