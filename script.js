const questions = document.querySelectorAll(".ques");
const answers = document.querySelectorAll(".ans");

questions.forEach((q, index) => {
    q.addEventListener("click", () => {
        if (answers[index].style.display === "block") {
            answers[index].style.display = "none";
        } else {
            answers[index].style.display = "block";
        }
    });
});
