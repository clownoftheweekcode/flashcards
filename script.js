let cards = [
    {answer: "", question: "", idx: 1},
    {answer: "", question: "", idx: 2},
    {answer: "", question: "", idx: 3},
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
let index = 0;

createNewCard.style.display = "none";
prevCardBtn.addEventListener("click", function() {
    index--;
    if (index < 0) {
        index = cards.length;
    } else {
        
    }
    cardIndex.textContent = cards[index].idx + "/" + cards.length;
    //console.log(index);
});
nextCardBtn.addEventListener("click", function() {
    index++;
    if (index > cards.length) {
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