import { Cart } from "./services/Cart";
import { Category } from "./models/Category";
import { Product } from "./models/Product";
import { User, UserRole } from "./models/User";

const electronics: Category = {
  id: 1,
  name: "Electronics"
};

const phone: Product = {
  id: 1,
  name: "Smartphone",
  price: 2000,
  category: electronics
};

const notebook: Product = {
  id: 2,
  name: "Notebook",
  price: 5000,
  category: electronics
};

const user = new User(
  1,
  "Maria",
  "maria@email.com",
  UserRole.CUSTOMER
);

const cart = new Cart();

cart.addItem(phone, 1);
cart.addItem(phone, 2);
cart.addItem(notebook, 1);

console.log(cart.getItems());
console.log("Total de itens:", cart.getTotalItems());
console.log("Preço final:", cart.getFinalPrice());
