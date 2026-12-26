/** @format */

const path = require("path");

require("dotenv").config({
  path: path.join(__dirname, ".env"),
});

const express = require("express");
const app = express();

const PORT = process.env.PORT;

const connectToDb = require("./config/db");
const QRCcode = require("qrcode");
const cors = require("cors");

const {
  Suber,
  validateNewSuber,
  validateUpdateSuber,
} = require("./models/Suber");

/* connect to database */
connectToDb();

/* middlewares */
app.use(express.json());
app.use(cors());

async function generateQr(id) {
  const qr = await QRCcode.toDataURL(id);
  return qr;
}

/**
 * @desc  Get all subers
 * @route /subers
 * @method Get
 * @access public
 */
app.get("/subers", async (req, res) => {
  const subers = await Suber.find();
  res.status(200).json(subers);
});

/**
 * @desc  Get suber by id
 * @route /subers/:id
 * @method GET
 * @access public
 */
app.get("/subers/:id", async (req, res) => {
  const suber = await Suber.findById(req.params.id);
  if (suber) {
    res.status(201).json(suber);
  } else {
    res.status(404).json({ massage: "suber is not found" });
  }
});

/**
 * @desc  Create new suber
 * @route /subers
 * @method POST
 * @access public
 */
app.post("/subers", async (req, res) => {
  const { error } = validateNewSuber(req.body);
  if (error) {
    return res.status(400).json({
      message: error.details[0].message,
    });
  }

  const suber = new Suber({
    name: req.body.name,
    phoneNumber: req.body.phoneNumber,
    powderNumber: req.body.powderNumber,
    subDate: req.body.subDate,
    subPeriodInMonths: req.body.subPeriodInMonths,
    loafs: req.body.loafs,
    qrCode: "",
  });

  await suber.save();

  const qrCode = await generateQr(suber._id.toString());
  suber.qrCode = qrCode;

  const result = await suber.save();
  return res.status(201).json(result);
});

/**
 * @desc  Update suber
 * @route /subers/:id
 * @method PUT
 * @access public
 */
app.put("/subers/:id", async (req, res) => {
  const { error } = validateUpdateSuber(req.body);
  if (error) {
    return res.status(400).json({
      massage: error.details[0].message,
    });
  }

  const updatedSuber = await Suber.findByIdAndUpdate(
    req.params.id,
    {
      $set: {
        name: req.body.name,
        phoneNumber: req.body.phoneNumber,
        powderNumber: req.body.powderNumber,
        subDate: req.body.subDate,
        subPeriodInMonths: req.body.subPeriodInMonths,
        loafs: req.body.loafs,
      },
    },
    { new: true }
  );

  return res.status(200).json(updatedSuber);
});

/**
 * @desc  Delete suber
 * @route /subers/:id
 * @method DELETE
 * @access public
 */
app.delete("/subers/:id", async (req, res) => {
  const deletedSuber = await Suber.findByIdAndDelete(req.params.id);
  if (deletedSuber) {
    return res.status(200).json({
      message: "Suber has been deleted",
    });
  } else {
    return res.status(404).json({
      message: "Suber is not found",
    });
  }
});

app.listen(PORT, () => {
  console.log("Server is running on port:", PORT);
});
