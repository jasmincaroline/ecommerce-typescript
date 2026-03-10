"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Cart_1 = require("./services/Cart");
const User_1 = require("./models/User");
const electronics = {
    id: 1,
    name: "Electronics"
};
const phone = {
    id: 1,
    name: "Smartphone",
    price: 2000,
    category: electronics
};
const notebook = {
    id: 2,
    name: "Notebook",
    price: 5000,
    category: electronics
};
const user = new User_1.User(1, "Maria", "maria@email.com", User_1.UserRole.CUSTOMER);
const cart = new Cart_1.Cart();
cart.addItem(phone, 1);
cart.addItem(phone, 2);
cart.addItem(notebook, 1);
console.log(cart.getItems());
console.log("Total de itens:", cart.getTotalItems());
console.log("Preço final:", cart.getFinalPrice());
//# sourceMappingURL=index.js.map