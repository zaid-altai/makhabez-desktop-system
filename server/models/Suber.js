/** @format */

const mongoose = require("mongoose");
const joi = require("joi");
const suberSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    phoneNumber: {
      type: String,
      required: true,
    },
    powderNumber: {
      type: String,
      required: true,
    },
    subDate: {
      type: Date,
      required: true,
    },
    subPeriodInMonths: {
      type: String,
      required: true,
    },
    loafs: {
      type: String,
      required: true,
    },
    qrCode: {
      type: String,
    },
  },
  { timestamps: true }
);

const Suber = mongoose.model("Suber", suberSchema);

function validateNewSuber(object) {
  const schema = joi.object({
    name: joi.string().required(),
    phoneNumber: joi.string().required(),
    powderNumber: joi.string().required(),
    subDate: joi.date().required(),
    subPeriodInMonths: joi.string().required(),
    loafs: joi.string().required(),
    qrcode: joi.string(),
  });
  return schema.validate(object);
}
function validateUpdateSuber(object) {
  const schema = joi.object({
    name: joi.string(),
    phoneNumber: joi.string(),
    powderNumber: joi.string(),
    subDate: joi.string(),
    subPeriodInMonths: joi.string(),
    loafs: joi.string(),
  });
  return schema.validate(object);
}

module.exports = { Suber, validateNewSuber, validateUpdateSuber };
