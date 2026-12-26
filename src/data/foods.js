import biryani from "../assets/biryani.jpg";
import Burger from "../assets/Burger.jpg";
import French from "../assets/French.jpg";
import Pizza from "../assets/Pizza.jpg";
import Sandwhich from "../assets/Sandwhich.jpg";

const foods = [
  {
    id: 1,
    name: "Biryani",
    price: 250,
    description: "Delicious spicy chicken biryani",
    image: biryani,
    available: true
  },
  {
    id: 2,
    name: "Zinger Burger",
    price: 450,
    description: "Delicious crispy Zinger Burger",
    image: Burger,
    available: false,
  },
  {
    id: 3,
    name: "Pizza",
    price: 900,
    description: "Delicious cheesy pizza",
    image: Pizza,
    available: true
  },
  {
    id: 4,
    name: "French Fries",
    price: 150,
    description: "Crispy French Fries",
    image: French,
    available: false
  },
  {
    id: 5,
    name: "Sandwich",
    price: 200,
    description: "Fresh and delicious sandwich",
    image: Sandwhich,
   available: true
  },
  {
    id: 6,
    name: "Chicken Roll",
    price: 300,
    description: "Delicious spicy chicken roll",
    image: Burger,
    available: false
  }
];

export default foods;