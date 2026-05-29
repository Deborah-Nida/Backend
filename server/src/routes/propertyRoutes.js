import express from "express";

const router = express.Router();

router.get("/properties", (req, res) => {

  res.json([
    {
      id: 1,
      title: "Modern Apartment",
      price: 12000,
      location: "Addis Ababa"
    },

    {
      id: 2,
      title: "Studio Room",
      price: 8000,
      location: "Bole"
    }
  ]);

});

export default router;