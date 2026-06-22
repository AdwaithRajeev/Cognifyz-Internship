console.log("Welcome to Guess The Number Game");

const secretNumber = 7;

const guess = 5;

if(guess === secretNumber){
    console.log("You Win");
}

else if(guess > secretNumber){

    console.log("Too High");
}
else if(guess< secretNumber){

    console.log("Too Low");
}



