const grossBtn = document.getElementById("grossBtn");
const netBtn = document.getElementById("netBtn");
const calculate = document.getElementById("calculate");
const clear = document.getElementById("clear");
const salaryLabel = document.getElementById("salaryLabel");
const input = document.getElementById("salaryInput");
const message = document.getElementById("message");
const grossSalary = document.getElementById("grossSalary");
const netSalary = document.getElementById("netSalary");
const taxBracket = document.getElementById("taxBracket");
const taxRate = document.getElementById("taxRate");
const taxDeduction = document.getElementById("taxDeduction");
const incomeTax = document.getElementById("incomeTax");
const pension = document.getElementById("pension");
const totalDeduction = document.getElementById("totalDeduction");

let gross = true;
let taxRateVar = 0;
let pensionVar = 0;
let incomeTaxVar = 0;
let totalDeductionVar = 0;
let taxDeductionVar = 0;
let netSalaryVar = 0;
let totalRate = 0;
let grossSalaryVar = 0;
let taxBracketVar = 0;


netBtn.addEventListener("click",function(){
    salaryLabel.textContent = "Net Salary (ETB)";
    gross = false;
});

grossBtn.addEventListener("click",function(){
    salaryLabel.textContent = "Gross Salary (ETB)";
    gross = true;
});

calculate.addEventListener("click",function(){
    
    let value = Number(input.value);

    if(input.value === ""){
        message.textContent = "enter salary first";
        setTimeout(()=>{
            message.textContent = "";
        },3000);
    }else if( value <= 0){
        message.textContent = "salary must be greater than zero";
        setTimeout(()=>{
            message.textContent = "";
        },3000);
    }else{
        if(gross){
            grossSalaryVar = value;
            grossNet(grossSalaryVar);
        }else{
            netSalaryVar = value;
            netGross(netSalaryVar);
        }
    }
});

function bracketTax(grossSalaryVar){

    if (grossSalaryVar <=2000){
        taxRateVar = 0;
        taxDeductionVar = 0;
        taxBracketVar = "0-2000";
    }
    else if (grossSalaryVar>=2001 && grossSalaryVar <=4000){
        taxRateVar = 15;
        taxDeductionVar = 300;
        taxBracketVar = "2001-4000";
    }
    else if (grossSalaryVar>=4001 && grossSalaryVar <=7000){
        taxRateVar = 20;
        taxDeductionVar = 500;
        taxBracketVar = "4001-7000";
    }
    else if (grossSalaryVar>=7001 && grossSalaryVar <=10000){
        taxRateVar = 25;
        taxDeductionVar = 850;
        taxBracketVar = "7001-10000";
    }
    else if (grossSalaryVar>=10001 && grossSalaryVar <=14000){
        taxRateVar = 30;
        taxDeductionVar = 1350;
        taxBracketVar = "10001-14000";
    }
    else{
        taxRateVar = 35;
        taxDeductionVar = 2050;
        taxBracketVar = "Above 14000";
    }
    incomeTaxCalculation(grossSalaryVar);
}

function incomeTaxCalculation(grossSalaryVar){
    incomeTaxVar = ((grossSalaryVar*taxRateVar)/100)-taxDeductionVar;
}

function pensionCalculation(grossSalaryVar){
    pensionVar = (grossSalaryVar*7)/100;
}

function grossNet(grossSalaryVar){

    bracketTax(grossSalaryVar);
    pensionCalculation(grossSalaryVar);

    totalDeductionVar = pensionVar + incomeTaxVar;

    netSalaryVar = grossSalaryVar - totalDeductionVar;
    
    display();
}

function display(){
    grossSalary.textContent = grossSalaryVar.toFixed(2);
    netSalary.textContent = netSalaryVar.toFixed(2);
    taxBracket.textContent = taxBracketVar;
    taxRate.textContent = taxRateVar+"%";
    taxDeduction.textContent = taxDeductionVar.toFixed(2);
    incomeTax.textContent = incomeTaxVar.toFixed(2);
    pension.textContent = pensionVar.toFixed(2);
    totalDeduction.textContent = totalDeductionVar.toFixed(2);
}

function netGross(netSalaryVar){
    netBracket(netSalaryVar);

    totalRate = (7 + taxRateVar)/100;

    console.log(netSalaryVar);
    console.log(taxDeductionVar);
    console.log(totalRate);

    grossSalaryVar = (netSalaryVar - taxDeductionVar)/(1-totalRate);

    incomeTaxCalculation(grossSalaryVar);

    pensionCalculation(grossSalaryVar);

    totalDeductionVar = pensionVar + incomeTaxVar;

    display();

    
}

function netBracket(netSalaryVar){
    if (netSalaryVar <=1860){
        taxRateVar = 0;
        taxDeductionVar = 0;
        taxBracketVar = "0-2000";
    }
    else if (netSalaryVar>1860 && netSalaryVar <=3420){
        taxRateVar = 15;
        taxDeductionVar = 300;
        taxBracketVar = "2001-4000";
    }
    else if (netSalaryVar>3420 && netSalaryVar <=5610){
        taxRateVar = 20;
        taxDeductionVar = 500;
        taxBracketVar = "4001-7000";
    }
    else if (netSalaryVar>5610 && netSalaryVar <=7650){
        taxRateVar = 25;
        taxDeductionVar = 850;
        taxBracketVar = "7001-10000";
    }
    else if (netSalaryVar>7650 && netSalaryVar <=10170){
        taxRateVar = 30;
        taxDeductionVar = 1350;
        taxBracketVar = "10001-14000";
    }
    else{
        taxRateVar = 35;
        taxDeductionVar = 2050;
        taxBracketVar = "Above 14000";
    }
}

clear.addEventListener("click",function(){
    input.value="";
    salaryLabel.textContent = "Gross Salary (ETB)";
    gross = true;
    taxRateVar = 0;
    pensionVar = 0;
    incomeTaxVar = 0;
    totalDeductionVar = 0;
    taxDeductionVar = 0;
    netSalaryVar = 0;
    totalRate = 0;
    grossSalaryVar = 0;
    taxBracketVar = 0;
    display();
});