// QUIZ FUNCTION
function checkQuiz(){

    let score = 0;

    // Get selected answers
    let answers = document.querySelectorAll("input[type='radio']:checked");

    answers.forEach(ans => {
        score += Number(ans.value);
    });

    document.getElementById("score").innerText =
        "Your Score: " + score + "/3";
}


// FETCH JOKE API
async function getJoke(){

    try {
        let response = await fetch("https://official-joke-api.appspot.com/random_joke");
        let data = await response.json();

        document.getElementById("joke").innerText =
            data.setup + " 😂 " + data.punchline;
    }
    catch(error){
        document.getElementById("joke").innerText =
            "Failed to load joke. Try again.";
    }
}