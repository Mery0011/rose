import express from "express";
const routerAdmin = express.Router();

import coffeeshopController from "./controllers/coffeeshop.controller";
import productController from "./controllers/product.controller";
import makeUploader from "./libs/utils/uploader";
import { getContacts } from "./controllers/contact.controller";

routerAdmin.get("/messages", coffeeshopController.verifyCoffeeShop, getContacts);

/** Coffee Shop */

routerAdmin.get(
    "/",
    coffeeshopController.goHome
);

routerAdmin
    .get(
        "/login",
        coffeeshopController.getLogin
    )
    .post(
        "/login",
        coffeeshopController.processLogin
    );

routerAdmin
    .get(
        "/signup",
        coffeeshopController.getSignup
    )
    .post(
        "/signup",
        makeUploader("members").single("memberImage"),
        coffeeshopController.processSignup
    );

routerAdmin.get(
    "/logout",
    coffeeshopController.logout
);

routerAdmin.get(
    "/check-me",
    coffeeshopController.checkAuthSession
);


/** Product */

routerAdmin.get(
    "/product/all",
    coffeeshopController.verifyCoffeeShop,
    productController.getAllProducts
);

routerAdmin.post(
    "/product/create",
    coffeeshopController.verifyCoffeeShop,
    makeUploader("products").array("productImages", 5),
    productController.createNewProduct
);

routerAdmin.post(
    "/product/:id",
    coffeeshopController.verifyCoffeeShop,
    productController.updateChosenProduct
);


/** User */

routerAdmin.get(
    "/user/all",
    coffeeshopController.verifyCoffeeShop,
    coffeeshopController.getUsers
);

routerAdmin.post(
    "/user/create",
    coffeeshopController.verifyCoffeeShop,
    makeUploader("members").single("memberImage"),
    coffeeshopController.createNewUser
);

routerAdmin.post(
    "/user/edit",
    coffeeshopController.verifyCoffeeShop,
    coffeeshopController.updateChosenUser
);

export default routerAdmin;
