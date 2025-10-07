

function totalSallary(first, second, third){
    const firstEmpStart = 20000;
    const secondEmpStart = 15000;
    const thirdEmpStart = 30000;
    const firstEmpIncriment = 5000 * first;
    const firstEmpTotalSal = firstEmpStart + firstEmpIncriment;
    const secondEmpIncriment = 7000 * second;
    const secondEmpTotalSal = secondEmpStart + secondEmpIncriment;
    const thirdEmpIncriment = 4000 * third;
    const thirdEmpTotalSal = thirdEmpStart + thirdEmpIncriment;
    const totalSallary = firstEmpTotalSal + secondEmpTotalSal + thirdEmpTotalSal;
    return totalSallary;
}

const experience = totalSallary(5, 3, 0);
const totalSal = experience;
console.log("Total sallary ", totalSal);