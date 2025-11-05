// --- 20 Blue Hat (Defensive Security) vragen ---
const questions = [
  { question: "Wat is het doel van een Blue Hat hacker?", answers: [
    {text:"Verdedigen en beschermen van systemen", correct:true},
    {text:"Aanvallen uitvoeren op netwerken", correct:false},
    {text:"Ontwerpen van exploits", correct:false},
    {text:"Wachtwoorden raden", correct:false}]},
  { question: "Wat doet een IDS (Intrusion Detection System)?", answers: [
    {text:"Detecteert ongebruikelijke of verdachte activiteiten", correct:true},
    {text:"Voert updates uit", correct:false},
    {text:"Maakt back-ups", correct:false},
    {text:"Slaat data op", correct:false}]},
  { question: "Wat is een firewall?", answers: [
    {text:"Een systeem dat ongewenst verkeer blokkeert", correct:true},
    {text:"Een type virus", correct:false},
    {text:"Een back-upserver", correct:false},
    {text:"Een cloudplatform", correct:false}]},
  { question: "Wat is incident response?", answers: [
    {text:"De procedure na een beveiligingsincident", correct:true},
    {text:"Het testen van software", correct:false},
    {text:"Het versturen van rapporten", correct:false},
    {text:"Het inrichten van netwerken", correct:false}]},
  { question: "Wat is log monitoring?", answers: [
    {text:"Analyseren van systeemlogs op afwijkingen", correct:true},
    {text:"Back-ups controleren", correct:false},
    {text:"Virussen verwijderen", correct:false},
    {text:"Data herstellen", correct:false}]},
  { question: "Wat is patch management?", answers: [
    {text:"Regelmatig bijwerken van software om lekken te dichten", correct:true},
    {text:"Gebruikersrechten instellen", correct:false},
    {text:"Firewallregels verwijderen", correct:false},
    {text:"Servers herstarten", correct:false}]},
  { question: "Wat is een honeypot?", answers: [
    {text:"Een nep-systeem om hackers te lokken", correct:true},
    {text:"Een firewalltool", correct:false},
    {text:"Een antivirusprogramma", correct:false},
    {text:"Een DDoS-aanval", correct:false}]},
  { question: "Wat doet een SIEM-systeem?", answers: [
    {text:"Verzamelt en analyseert beveiligingsinformatie", correct:true},
    {text:"Slaat wachtwoorden op", correct:false},
    {text:"Maakt antivirus-updates", correct:false},
    {text:"Verwijdert spam", correct:false}]},
  { question: "Wat is het doel van threat intelligence?", answers: [
    {text:"Informatie verzamelen over mogelijke dreigingen", correct:true},
    {text:"Het hacken van vijandige netwerken", correct:false},
    {text:"Encryptie verwijderen", correct:false},
    {text:"Data kopiëren", correct:false}]},
  { question: "Wat is een 'security policy'?", answers: [
    {text:"Regels en richtlijnen voor beveiliging", correct:true},
    {text:"Een firewallconfiguratie", correct:false},
    {text:"Een database", correct:false},
    {text:"Een e-mailfilter", correct:false}]},
  { question: "Wat is 'least privilege'?", answers: [
    {text:"Gebruikers enkel minimale rechten geven", correct:true},
    {text:"Alleen adminrechten gebruiken", correct:false},
    {text:"Toegang tot alle bestanden", correct:false},
    {text:"Firewalls uitschakelen", correct:false}]},
  { question: "Wat doet network segmentation?", answers: [
    {text:"Verdelen van netwerk in veilige zones", correct:true},
    {text:"Encryptie uitschakelen", correct:false},
    {text:"Bestanden verwijderen", correct:false},
    {text:"Logs wissen", correct:false}]},
  { question: "Wat is endpoint protection?", answers: [
    {text:"Beveiliging van apparaten binnen een netwerk", correct:true},
    {text:"Firewall voor routers", correct:false},
    {text:"Een e-mailfilter", correct:false},
    {text:"Een VPN-tool", correct:false}]},
  { question: "Wat is MFA (Multi-Factor Authentication)?", answers: [
    {text:"Meerdere verificatiemethoden gebruiken bij inloggen", correct:true},
    {text:"Snel inloggen via één wachtwoord", correct:false},
    {text:"Automatisch wachtwoorden opslaan", correct:false},
    {text:"Gebruikers verwijderen", correct:false}]},
  { question: "Wat is vulnerability management?", answers: [
    {text:"Kwetsbaarheden identificeren en verhelpen", correct:true},
    {text:"Gebruikers beheren", correct:false},
    {text:"Servers bouwen", correct:false},
    {text:"DDoS-aanvallen simuleren", correct:false}]},
  { question: "Wat is data loss prevention (DLP)?", answers: [
    {text:"Voorkomen dat gevoelige data uitlekt", correct:true},
    {text:"Gegevens sneller verzenden", correct:false},
    {text:"Data verwijderen", correct:false},
    {text:"Cloudopslag beheren", correct:false}]},
  { question: "Wat doet een patch?", answers: [
    {text:"Repareert een beveiligingslek in software", correct:true},
    {text:"Versnelt de CPU", correct:false},
    {text:"Verwijdert malware", correct:false},
    {text:"Verbetert audio", correct:false}]},
  { question: "Wat is een SOC (Security Operations Center)?", answers: [
    {text:"Team dat beveiligingsincidenten monitort", correct:true},
    {text:"Software voor antivirus", correct:false},
    {text:"Server voor logs", correct:false},
    {text:"Firewallprogramma", correct:false}]},
  { question: "Wat is whitelisting?", answers: [
    {text:"Alleen goedgekeurde applicaties toestaan", correct:true},
    {text:"Alles blokkeren", correct:false},
    {text:"Malware scannen", correct:false},
    {text:"IP’s verbergen", correct:false}]},
  { question: "Wat is threat hunting?", answers: [
    {text:"Proactief zoeken naar dreigingen in systemen", correct:true},
    {text:"Automatisch blokkeren van spam", correct:false},
    {text:"Firewallregels opschonen", correct:false},
    {text:"Gebruikers toevoegen", correct:false}]}
];
// --- Elementen ---
const questionElement = document.getElementById('question');
const answerButtons = document.getElementById('answer-buttons');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const feedbackDiv = document.getElementById('feedback');
const scoreDisplay = document.getElementById('score-display');
const progressBar = document.getElementById('progress-bar');
const timerBar = document.getElementById('timer-bar');

// --- Audio feedback ---
const correctSound = new Audio('https://www.soundjay.com/buttons/sounds/button-4.mp3');
const wrongSound = new Audio('https://www.soundjay.com/buttons/sounds/button-10.mp3');

let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let answered = false;
let timer;
let timePerQuestion = 15;
let timeLeft = timePerQuestion;

// Highscore
let highscore = localStorage.getItem('highscore') || 0;

// --- Helpers ---
function shuffleArray(array) {
  for (let i = array.length-1; i>0; i--){
    const j = Math.floor(Math.random()*(i+1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// --- Start quiz ---
function startQuiz(){
  shuffledQuestions = [...questions];
  shuffleArray(shuffledQuestions);
  currentQuestionIndex = 0;
  score = 0;
  updateScoreDisplay();
  nextBtn.style.display='none';
  restartBtn.style.display='none';
  feedbackDiv.textContent='';
  showQuestion();
}

// --- Vraag tonen ---
function showQuestion(){
  answered=false;
  answerButtons.innerHTML='';
  feedbackDiv.textContent='';
  clearInterval(timer);

  const q = shuffledQuestions[currentQuestionIndex];
  const shuffledAnswers = [...q.answers];
  shuffleArray(shuffledAnswers);

  questionElement.textContent=q.question;
  shuffledAnswers.forEach(ans=>{
    const btn=document.createElement('button');
    btn.className='answer-btn';
    btn.textContent=ans.text;
    btn.dataset.correct=ans.correct;
    btn.addEventListener('click',()=>selectAnswer(btn));
    answerButtons.appendChild(btn);
  });

  timeLeft=timePerQuestion;
  timerBar.style.width='100%';
  timer = setInterval(()=>{
    timeLeft--;
    timerBar.style.width=`${(timeLeft/timePerQuestion)*100}%`;
    if(timeLeft<=0){
      clearInterval(timer);
      answered=true;
      feedbackDiv.textContent="Tijd om!";
      disableAnswers();
      nextBtn.style.display='inline-block';
    }
  },1000);

  updateProgress();
  nextBtn.style.display='none';
}

// --- Antwoord selecteren ---
function selectAnswer(button){
  if(answered) return;
  answered=true;
  clearInterval(timer);

  const isCorrect = button.dataset.correct==='true';
  if(isCorrect){
    button.classList.add('correct');
    score+=timeLeft;
    feedbackDiv.textContent="Correct! ✅";
    correctSound.play();
  } else{
    button.classList.add('wrong');
    const correctBtn = Array.from(answerButtons.children).find(b=>b.dataset.correct==='true');
    if(correctBtn) correctBtn.classList.add('correct');
    feedbackDiv.textContent=`Fout! ❌ Het juiste antwoord: ${correctBtn.textContent}`;
    wrongSound.play();
  }

  disableAnswers();
  updateScoreDisplay();
  nextBtn.style.display='inline-block';
}

// --- Buttons ---
function disableAnswers(){
  Array.from(answerButtons.children).forEach(b=>b.disabled=true);
}

nextBtn.addEventListener('click',()=>{
  currentQuestionIndex++;
  if(currentQuestionIndex<shuffledQuestions.length){
    showQuestion();
  } else{
    showScore();
  }
});

restartBtn.addEventListener('click',()=>{startQuiz();});

// --- Score & voortgang ---
function updateScoreDisplay(){
  scoreDisplay.textContent=`Score: ${score} | Highscore: ${highscore}`;
}

function updateProgress(){
  const percent = (currentQuestionIndex/shuffledQuestions.length)*100;
  progressBar.style.width=`${percent}%`;
}

// --- Eindscherm ---
function showScore(){
  questionElement.textContent=`Je eindscore is ${score} punten! 🎉`;
  answerButtons.innerHTML='';
  nextBtn.style.display='none';
  restartBtn.style.display='inline-block';
  feedbackDiv.textContent='';

  if(score>highscore){
    highscore=score;
    localStorage.setItem('highscore',highscore);
  }
  updateScoreDisplay();
}

// --- Start ---
startQuiz();