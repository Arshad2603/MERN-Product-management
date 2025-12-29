import express from "express";

import { getProducts,createProduct, updateProduct, deleteProduct } from "../controller/productcontroller.js";

const router = express.Router();

router.get("/", getProducts)

router.post("/", createProduct);// Request function handles GET requests in the localhost

router.put("/:id" , updateProduct);

router.delete("/:id" , deleteProduct) 

export default router;

