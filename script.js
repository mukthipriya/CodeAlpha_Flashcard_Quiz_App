
// Sample flashcards
let flashcards = JSON.parse(
    localStorage.getItem("flashcards")
) || [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language. It creates the structure of web pages."
    },
    {
        question: "What is CSS?",
        answer: "CSS stands for Cascading Style Sheets. It is used to design web pages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript is a programming language used to make websites interactive."
    }
];

// Current card position
let currentIndex = 0;

// Track editing
let editingIndex = -1;

// Get HTML elements
const question = document.getElementById("question");
const answer = document.getElementById("answer");
const answerBox = document.getElementById("answerBox");
const showAnswerBtn = document.getElementById("showAnswerBtn");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const questionInput = document.getElementById("questionInput");
const answerInput = document.getElementById("answerInput");

const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");
const deleteBtn = document.getElementById("deleteBtn");

// Save flashcards in browser storage
function saveToStorage() {
    localStorage.setItem(
        "flashcards",
        JSON.stringify(flashcards)
    );
}

// Display the current flashcard
function displayCard() {

    const total = flashcards.length;

    if (total === 0) {
        question.textContent = "No flashcards available";
        answer.textContent = "";
        document.getElementById("cardLabel").textContent = "EMPTY";
        document.getElementById("cardCount").textContent = "Card 0 of 0";
        document.getElementById("progressPercent").textContent = "0%";
        document.getElementById("progressFill").style.width = "0%";

        answerBox.classList.add("hidden");
        showAnswerBtn.disabled = true;
        prevBtn.disabled = true;
        nextBtn.disabled = true;
        deleteBtn.disabled = true;

        return;
    }

    const card = flashcards[currentIndex];

    question.textContent = card.question;
    answer.textContent = card.answer;

    answerBox.classList.add("hidden");
    showAnswerBtn.textContent = "Show Answer";
    showAnswerBtn.disabled = false;

    document.getElementById("cardLabel").textContent = "QUESTION";
    document.getElementById("cardCount").textContent =
        `Card ${currentIndex + 1} of ${total}`;

    const percentage = Math.round(
        ((currentIndex + 1) / total) * 100
    );

    document.getElementById("progressPercent").textContent =
        percentage + "%";

    document.getElementById("progressFill").style.width =
        percentage + "%";

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === total - 1;
    deleteBtn.disabled = false;
}

// Show or hide answer
showAnswerBtn.addEventListener("click", function () {

    if (flashcards.length === 0) return;

    answerBox.classList.toggle("hidden");

    if (answerBox.classList.contains("hidden")) {
        showAnswerBtn.textContent = "Show Answer";
    } else {
        showAnswerBtn.textContent = "Hide Answer";
    }
});

// Previous card
prevBtn.addEventListener("click", function () {

    if (currentIndex > 0) {
        currentIndex--;
        displayCard();
    }
});

// Next card
nextBtn.addEventListener("click", function () {

    if (currentIndex < flashcards.length - 1) {
        currentIndex++;
        displayCard();
    }
});

// Add or update flashcard
saveBtn.addEventListener("click", function () {

    const q = questionInput.value.trim();
    const a = answerInput.value.trim();

    if (q === "" || a === "") {
        alert("Please enter both question and answer!");
        return;
    }

    const newCard = {
        question: q,
        answer: a
    };

    if (editingIndex === -1) {

        flashcards.push(newCard);
        currentIndex = flashcards.length - 1;

        alert("Flashcard added successfully!");

    } else {

        flashcards[editingIndex] = newCard;
        currentIndex = editingIndex;

        alert("Flashcard updated successfully!");

    }

    saveToStorage();
    clearForm();
    displayCard();
});

// Edit current flashcard
const editBtn = document.createElement("button");

editBtn.textContent = "Edit Current Flashcard";
editBtn.className = "show-btn";
editBtn.style.marginTop = "10px";
editBtn.style.width = "100%";

document.querySelector(".manage-section").insertBefore(
    editBtn,
    deleteBtn
);

editBtn.addEventListener("click", function () {

    if (flashcards.length === 0) return;

    editingIndex = currentIndex;

    questionInput.value = flashcards[currentIndex].question;
    answerInput.value = flashcards[currentIndex].answer;

    saveBtn.textContent = "Update Flashcard";
    cancelBtn.classList.remove("hidden");

});

// Cancel editing
cancelBtn.addEventListener("click", clearForm);

function clearForm() {

    questionInput.value = "";
    answerInput.value = "";

    editingIndex = -1;

    saveBtn.textContent = "Add Flashcard";
    cancelBtn.classList.add("hidden");
}

// Delete current flashcard
deleteBtn.addEventListener("click", function () {

    if (flashcards.length === 0) return;

    const confirmDelete = confirm(
        "Are you sure you want to delete this flashcard?"
    );

    if (confirmDelete) {

        flashcards.splice(currentIndex, 1);

        if (currentIndex >= flashcards.length) {
            currentIndex = Math.max(0, flashcards.length - 1);
        }

        saveToStorage();
        displayCard();

    }

});

// Load the first flashcard
displayCard();
