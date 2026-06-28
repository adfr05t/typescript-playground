import cafes from "./cafes.js";

const dollarSigns = '$$';
const deliveryTimeMax = 90;
const maxDistance = 10;
let result: string;

const priceBracket: number = dollarSigns.length;

const filteredcafes = cafes.filter((cafe) =>
{
	if (cafe.priceBracket > priceBracket)
	{
	return false;
	}

	if (cafe.deliveryTimeMinutes > deliveryTimeMax)
	{
	return false;
	}

	if (cafe.distance > maxDistance)
	{
	return false;
	}

	return cafe;
});

if (filteredcafes.length === 0)
{
  	result = 'There are no cafes available right now.';
}
else
{
  	result = `We found ${filteredcafes.length} cafes. They are ${filteredcafes.map(cafe => cafe.name).join(', ')}.`;
}

console.log(result);

// const isItOpen: boolean 
