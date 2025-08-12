let firstNumber="";
let secondNumber="";
let operator="";

function append(Number){        //append(8)
    playSound()
    if(operator===""){
        firstNumber+=Number;    //firstnumber=8
        document.getElementById('res').value=firstNumber;
    }
    else{
        secondNumber+=Number;
        document.getElementById('res').value=firstNumber+operator+secondNumber;
    }

}
function operate(op){       //operat(+)
    playSound()
    operator=op; 
    document.getElementById('res').value=firstNumber+operator;           //operator=+
}

function calculate(){
    playSound()
    let result;
    switch(operator){
        case '+':
        result=parseInt(firstNumber)+parseInt(secondNumber);
        break;
        case '-':
        result=parseInt(firstNumber)-parseInt(secondNumber);
        break;
        case '*':
        result=parseInt(firstNumber)*parseInt(secondNumber);
        break;
        case '/':
        result=parseInt(firstNumber)/parseInt(secondNumber);
        break;
    }
    document.getElementById('res').value=result;
}
function clearresult(){
    playSound()
    firstNumber="";
    secondNumber="";
    operator="";
    document.getElementById('res').value="";
}

let clickSound = new Audio("Click - Sound Effect.mp3");
function playSound(){
    clickSound.currentTime=0;
    clickSound.play();
}

