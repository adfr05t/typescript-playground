import type {Cafe} from "./types.js";

const cafes: Cafe[] = [
{
    name: 'Sushi Express',
    priceBracket: 2,
    deliveryTimeMinutes: 40,
    hours: {open: 12, close: 5},
    distance: 5,
},
{
    name: 'Chicken Stop',
    priceBracket: 1,
    deliveryTimeMinutes: 20,
    hours: {open: 10, close: 5},
    distance: 8,
},
{
    name: 'Pizza Hut',
    priceBracket: 3,
    deliveryTimeMinutes: 60,
    hours: {open: 12, close: 8},
    distance: 1,
},
{
    name: 'Bagel Town',
    priceBracket: 1,
    deliveryTimeMinutes: 20,
    hours: {open: 11, close: 7},
    distance: 2,
},
{
    name: 'Curry Corner',
    priceBracket: 1,
    deliveryTimeMinutes: 20,
    hours: {open: 8, close: 6},
    distance: 12,
}
];
  
  export default cafes;