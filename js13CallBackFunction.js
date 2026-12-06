//***********CALLBACK function************ */

function a(){
    console.log('HI');
};

let b=function(callback){
    callback();
};

b(function a(){console.log('HI')});

//**********CALLBACK END************* */


//***another example***/

let add= (a,b)=>a+b;
let sub= (a,b)=>a-b;
let mul= (a,b)=>a*b;
let div= (a,b)=>a/b;


function calculator(a,b,callback){
    return callback(a,b);
};


let r1 = calculator(10,20,add);
console.log(r1);

r1 = calculator(20,10,sub);
console.log(r1);

r1=calculator(30,5,mul);
console.log(r1);

r1=calculator(12,2,div);
console.log(r1);
