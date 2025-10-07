

function phonePriceAvg(phone){
    const phonePrice = [];
    for(element of phone){
       phonePrice.push(element.price);
    }
    let sum = 0;
    for(price of phonePrice){
        sum = sum + price;
    }
    const phonePriceElement = phonePrice.length;
    const average = sum / phonePriceElement;
    return average;
}

const phone = [
    {model: 'phoneA', brand: 'samsung', price: 20000},
    {model: 'phoneB', brand: 'oppo', price: 15000},
    {model: 'phoneC', brand: 'redmi', price: 22000},
    {model: 'phoneD', brand: 'realme', price: 12000},
];
const phoneAvg = phonePriceAvg(phone);
console.log("Phone Price Average ", phoneAvg);