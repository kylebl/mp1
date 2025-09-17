let one=document.getElementById("one");
let two=document.getElementById("two");
let output=document.getElementById("output");

function pushResult(result){
    output.innerHTML = result;
    if (result < 0) output.style.color = "red";
    else output.style.color = "";
}

function doAdd(){
    pushResult(String(Number(one.value)+Number(two.value)));
}

function doSub(){ 
    pushResult(String(Number(one.value)-Number(two.value))); 
}

function doMul(){ 
    pushResult(String(Number(one.value)*Number(two.value))); 
}

function doDiv(){ 
    pushResult(String(Number(one.value)/Number(two.value)));
}

function doPow(){
    let absExp = Math.abs(Number(two.value));
    let result = 1;
    for (let i=0; i<absExp; i++)
        result*=Number(one.value);
    if (Number(two.value) < 0) result = 1 / result;
    pushResult(String(result))
}

function doClear(){
    one.value = ""
    two.value = ""
    output.innerHTML = ""
    output.style.color = ""
}