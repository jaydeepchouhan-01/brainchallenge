const questions = [
 {category:"GENERAL KNOWLEDGE",q:"Which is the largest planet in our solar system?",a:["Earth","Jupiter","Saturn","Mars"],correct:1},
 {category:"SCIENCE",q:"What is the chemical symbol for water?",a:["CO₂","O₂","H₂O","NaCl"],correct:2},
 {category:"MATHEMATICS",q:"What is 12 × 8?",a:["86","96","108","เธ"],correct:1},
 {category:"TECHNOLOGY",q:"What does HTML stand for?",a:["HyperText Markup Language","HighText Machine Language","HyperTool Multi Language","Home Tool Markup Language"],correct:0},
 {category:"GEOGRAPHY",q:"Which is the capital city of Japan?",a:["Seoul","Beijing","Tokyo","Bangkok"],correct:2},
 {category:"SCIENCE",q:"How many bones are there in a typical adult human body?",a:["206","201","212","198"],correct:0},
 {category:"LOGIC",q:"What comes next: 2, 4, 8, 16, ...?",a:["18","24","30","32"],correct:3},
 {category:"GENERAL KNOWLEDGE",q:"Which animal is known as the 'Ship of the Desert'?",a:["Horse","Camel","Elephant","Donkey"],correct:1},
 {category:"TECHNOLOGY",q:"Which of these is a programming language?",a:["Python","Eagle","Lotus","Falcon"],correct:0},
 {category:"ASTRONOMY",q:"What is the name of the star at the centre of our solar system?",a:["Sirius","Polaris","The Sun","Vega"],correct:2}
];
const $ = id => document.getElementById(id);
let current=0, score=0, correctCount=0, seconds=15, timer=null, player="Player", locked=false;
function show(id){["start-screen","quiz-screen","result-screen"].forEach(x=>$(x).classList.toggle("hidden",x!==id));}
$("start-btn").addEventListener("click",()=>{player=$("player-name").value.trim()||"Player";current=0;score=0;correctCount=0;show("quiz-screen");loadQuestion();});
function loadQuestion(){
 locked=false;seconds=15;$("next-btn").classList.add("hidden");$("feedback").textContent="Choose the best answer.";
 const q=questions[current];$("question-count").textContent=`QUESTION ${current+1} / ${questions.length}`;
 $("progress-bar").style.width=`${(current+1)/questions.length*100}%`;$("category").textContent=q.category;$("question-text").textContent=q.q;
 $("live-score").textContent=score;$("time-left").textContent=seconds;
 $("answers").innerHTML="";
 q.a.forEach((answer,i)=>{const b=document.createElement("button");b.className="answer";b.textContent=`${String.fromCharCode(65+i)}.  ${answer}`;b.addEventListener("click",()=>selectAnswer(i));$("answers").appendChild(b);});
 clearInterval(timer);timer=setInterval(()=>{seconds--;$("time-left").textContent=seconds;if(seconds<=0){clearInterval(timer);selectAnswer(-1);}},1000);
}
function selectAnswer(index){
 if(locked)return;locked=true;clearInterval(timer);const q=questions[current];const buttons=[...document.querySelectorAll(".answer")];
 buttons.forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add("correct");if(i===index&&index!==q.correct)b.classList.add("wrong");});
 if(index===q.correct){score+=10;correctCount++;$("feedback").textContent="Correct! Great thinking. +10 points";}else{$("feedback").textContent=index===-1?"Time is up!":"Not quite. The correct answer is highlighted.";}
 $("live-score").textContent=score;$("next-btn").textContent=current===questions.length-1?"See My Results →":"Next Question →";$("next-btn").classList.remove("hidden");
}
$("next-btn").addEventListener("click",()=>{current++;if(current<questions.length)loadQuestion();else finishGame();});
async function finishGame(){
 show("result-screen");const wrong=questions.length-correctCount;const accuracy=Math.round(correctCount/questions.length*100);
 $("final-score").textContent=score;$("correct-count").textContent=correctCount;$("wrong-count").textContent=wrong;$("accuracy").textContent=accuracy+"%";
 $("result-heading").textContent=score>=80?"Brilliant work!":score>=50?"Well played!":"Keep practising!";
 $("result-message").textContent=`${player}, you completed the Brain Challenge.`;
 $("save-status").textContent="Saving your score...";
 try{const response=await fetch("save_score.php",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:player,score:score,correct:correctCount,total:questions.length})});
 const data=await response.json();$("save-status").textContent=data.success?"Your score has been saved.":"Score could not be saved on this server.";
 }catch(e){$("save-status").textContent="Score saving needs a PHP-enabled web server.";}
}
$("play-again-btn").addEventListener("click",()=>{show("start-screen");$("player-name").value=player;});
