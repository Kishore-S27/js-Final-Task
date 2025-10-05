const questions = [
      {
        q: "What is 5 + 3?",
        options: ["6", "7", "8", "9"],
        correct: "8"
      },
      {
        q: "Which language runs in the browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        correct: "JavaScript"
      },
      {
        q: "Which is the largest planet?",
        options: ["Earth", "Jupiter", "Mars", "Venus"],
        correct: "Jupiter"
      }]
    
function submit(){
    let name=document.getElementById("name").value 
    let email=document.getElementById("email").value 
    let age=document.getElementById("age").value
    if(!name || !age || !email || isNaN(age)) {
            alert("Please fill all fields correctly.");
            }
            else if(age<=12){
                alert("Not eligible to attend the quiz(below 12)")
            }
      
              else{  document.getElementById("register").style.display="none";
                    document.getElementById("profileResult").style.display="none";
                document.getElementById("quizsection").style.display="block";}

                
           
             // Display quiz
    let quizForm = document.getElementById("quizForm");
    questions.forEach((q, i) => {
      let html = `<div class="card"><b>Q${i + 1}: ${q.q}</b><br>`;
      q.options.forEach(opt => {
        html += `<label>
          <input type="radio" name="q${i}" value="${opt}"> ${opt}
        </label><br>`;
      });
      html += `</div>`;
      quizForm.innerHTML += html;
    });
              student = {name,email, age};
           document.getElementById("profileResult").innerText =
           JSON.stringify(student, null, 2);
}
 

  

    // Submit quiz
    function submitQuiz() {
      let score = 0;
      questions.forEach((q, i) => {
        let ans = document.querySelector(`input[name="q${i}"]:checked`);
        if (ans && ans.value === q.correct) {
          score++;
        }
      });

      let percentage = (score / questions.length) * 100;
      document.getElementById("result").innerHTML =
        `You scored <b>${score}</b> out of <b>${questions.length}</b> 
         (<b>${percentage.toFixed(2)}%</b>)`;

                 document.getElementById("quizsection").style.display="none";
                 document.getElementById("result").style.display="block";
                 document.getElementById("profileResult").style.display="block";


               
             
    }


