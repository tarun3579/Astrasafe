import Contact from "../models/Contact.js";

/* ADD CONTACT */

export const addContact =
  async (req, res) => {

    try {

      const {
        name,
        phone,
        relationship,
      } = req.body;

      const contact =
        await Contact.create({

          user: req.user._id,

          name,
          phone,
          relationship,

        });

      res.status(201).json({

        message:
          "Contact added successfully",

        contact,

      });

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

};

/* GET CONTACTS */

export const getContacts =
  async (req, res) => {

    try {

      const contacts =
        await Contact.find({
          user: req.user._id,
        });

      res.status(200).json(contacts);

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

};

/* DELETE CONTACT */

export const deleteContact =
  async (req, res) => {

    try {

      await Contact.findByIdAndDelete(
        req.params.id
      );

      res.status(200).json({
        message:
          "Contact deleted",
      });

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

};