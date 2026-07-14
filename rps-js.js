const rock_button = document.querySelector(".rock");
const paper_button = document.querySelector(".paper");
const scissors_button = document.querySelector(".scissors");
const computer_score = document.querySelector(".computer-score-content");
const user_score = document.querySelector(".user-score-content");
const popup = document.querySelector(".popup");
const winner_text = document.querySelector(".winner-text");
const play_again = document.querySelector(".play-again");

let total_rounds = 0;
let user_score_js = 0;
let computer_score_js = 0;
let x;

function playRound(x){
    if(total_rounds==5){
        return;
    }
    else{
        let computer_choice;
        let y;
        y = Math.floor(Math.random()*3);
        if(y==0){computer_choice="rock"}
        else if(y==1){computer_choice="paper"}
        else{computer_choice="scissors"}

        if(x==computer_choice){
            computer_score_js++;
            user_score_js++;
        }
        else if(x=="rock" && computer_choice=="paper"){
            computer_score_js++;
        }
        else if(x=="paper" && computer_choice=="rock"){
            user_score_js++;
        }
        else if(x=="scissors" && computer_choice=="rock"){
            computer_score_js++;
        }
        else if(x=="rock" && computer_choice=="scissors"){
            user_score_js++;
        }
        else if(x=="paper" && computer_choice=="scissors"){
            computer_score_js++;
        }
        else if(x=="scissors" && computer_choice=="paper"){
            user_score_js++;
        }

    }
    computer_score.textContent = computer_score_js;
    user_score.textContent = user_score_js;
    total_rounds++;
    if(total_rounds==5){
        if(user_score_js>computer_score_js){
            winner_text.textContent = "User Wins!";
        }
        else if(user_score_js<computer_score_js){
            winner_text.textContent = "Computer Wins! LOSERRRR";
        }
        else if(user_score_js==computer_score_js){
            winner_text.textContent = "It's a Draw!";
        }
        popup.classList.remove("hidden");
    }
}

rock_button.addEventListener("click",() => playRound("rock"));
paper_button.addEventListener("click",() => playRound("paper"));
scissors_button.addEventListener("click",() => playRound("scissors"));
function resetgame(){
    total_rounds=0;
    computer_score_js=0;
    user_score_js=0;
    computer_score.textContent = computer_score_js;
    user_score.textContent = user_score_js; 
    popup.classList.add("hidden");
}
play_again.addEventListener("click",() => resetgame());