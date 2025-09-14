// In common js every file is module by default
// Module are encapsulated code .(share small code . )
// const fun = (name)=>{               //Arrow function
//     console.log(`Welcome ${name}`);
// };
// fun("raj")


const name="karan";
console.log(module);
module.exports={name};   //Export is used to send module form one file to another .

const info="Node js is an runtime environment . Which is used to design an runtime applications";
module.exports={info};