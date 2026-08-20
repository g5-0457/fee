console.clear();2
const prompt = require('prompt-sync')();

const store = "Rambo Store";
//var item1 = "Mobile";
//var item2 = "LapTop";
let items = ["item1","item2","item3"];
let prices = [2000, 5000, 3000];
console.log(items.length);
items.push("item4", "item5");
prices.push("6000","7000");
//items.pop();
console.log("Billing System");
console.log();
console.log("SrNo.\t","Item\t","Price");
for(let i = 0; i<items.length ; i++)
{
    console.log((i+1)+"\t",items[i],"\t",prices[i]);
}
console.log(items);
let srno = Number(prompt("Enetr Item no: "));
let quantity = Number(prompt("Enter Quantity: "));

let price = prices[srno-1];
let cost = price * quantity;
console.log("Amount without discount: ",cost);
let discount = 0;
if(cost>5000){ discount = cost*0.05;}
else if(cost>2000){ discount = cost*0.02;}
else{ discount = cost*0.01;}
console.log("Your Discount is: ", discount);
console.log("Your Bill Amount is: ",cost-discount);

console.log();