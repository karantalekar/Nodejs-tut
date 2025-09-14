const add = (a, b) => {
    console.log(`Addition is : ${a + b}`);

};
const sub = (a ,b) => {
    console.log(`Sustraction is : ${a - b}`);

};

const mul = (a, b) => {
    console.log(`Multiplication is : ${a * b}`);

};

const div = (a, b) => {
    console.log(`Division is : ${a / b}`);

};



module.exports = {
    addition: add,
    substraction: sub,
    multiplication: mul,
    division: div
};
