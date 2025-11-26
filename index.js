let num1 = Number(prompt('Enter the first number: '));
let num2 = Number(prompt('Enter the second number: '));

if (isNaN(num1) && isNaN(num2)) {
     alert("Please put in a valid Number :)");
     console.log("Please put in a valid Number :)")
} else {
    alert(`The sum of the given numbers ${num1} and ${num2} = ${num1 + num2}`);
    console.log(`The sum of the given numbers ${num1} and ${num2} = ${num1 + num2}`)
}
