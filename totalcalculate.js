

function totalCalk(laptop, tablet, mobile){
    const laptopCostTotal = laptop * 35000;
    const tabletCostTotal = tablet * 15000;
    const mobileCostTotal = mobile * 2000;
    const total = laptopCostTotal + tabletCostTotal + mobileCostTotal;
    return total;
}

const totalCost = totalCalk(2, 3, 5);
console.log("Total cost ", totalCost);