// 1 - require express
const express = require("express");
const {
	addProduct,
	getAllProduct,
	getOneProduct,
	deleteProduct,
	editProduct,
} = require("../controllers/product");
const isAuth = require("../midlleware/isAuth");
// 2 - express router
const router = express.Router();
// add product
router.post("/addproduct", isAuth, addProduct);

// get all product
router.get("/getProducts", getAllProduct);

// get one product
router.get("/:id", getOneProduct);

// delete product
router.delete("/:_id", deleteProduct);

// edit product
router.put("/:_id", editProduct);
// export
module.exports = router;
