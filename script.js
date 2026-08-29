let cards = [
    {answer: "a1", question: "q1", idx: 1},
    //{answer: "", question: "", idx: 2},
    //{answer: "", question: "", idx: 3},
];

let createNewCard = document.getElementById("createNewCard");
let prevCardBtn = document.getElementById("prevCard");
let nextCardBtn = document.getElementById("nextCard");
let cardAnswer = document.getElementById("cardAnswer");
let cardQuestion = document.getElementById("cardQuestion");
let createCardBtn = document.getElementById("createCardBtn");
let cancelCardBtn = document.getElementById("cancelCardBtn");
let flashCardText = document.getElementById("flashCardText");
let createNewCardBtn = document.getElementById("createNewCardBtn");
let cardIndex = document.getElementById("cardIndex");
let flashcard = document.getElementById("flashcard");
flashCardText.classList.add("question");
let flashcardTxt = document.getElementById("flashCardText");
let index = 0;

createNewCard.style.display = "none";
/* flashcard.addEventListener("click", function() {
    if (flashCardText.classList.contains("question")) {
        flashCardText.textContent = cards[index].answer;
        flashCardText.classList.remove("question");
    } else {
        flashCardText.textContent = cards[index].question;
        flashCardText.classList.add("question");
    }
}); */

prevCardBtn.addEventListener("click", function() {
    index--;
    if (index < 0) {
        index = cards.length - 1;
        setFlashCard(index);
    } else {
        
    }
    cardIndex.textContent = cards[index].idx + "/" + cards.length;
    //console.log(index);
});
nextCardBtn.addEventListener("click", function() {
    index++;
    if (index > cards.length -1 ) {
        index = 0;
    } else {
        
    }
    //console.log(index);
    cardIndex.textContent = cards[index].idx + "/" + cards.length;
});


createNewCardBtn.addEventListener("click", function() {
    createNewCard.style.display = "block";
});

cancelCardBtn.addEventListener("click", function() {
    createNewCard.style.display = "none";
});
createCardBtn.addEventListener("click", function() {

});
function setFlashCard(idx) {
    if (flashCardText.classList.contains("question")) {
        flashCardText.textContent = cards[idx].question;
    } else {
        flashCardText.textContent = cards[idx].answer;
    }
}

