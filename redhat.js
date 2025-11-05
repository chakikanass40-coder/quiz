// --- 20 Red Hat (Offensive Security) vragen ---
const questions = [
  { question: "Wat is het hoofddoel van een Red Hat hacker?", answers: [
    {text:"Aanvallend testen van beveiliging", correct:true},
    {text:"Verdedigen van netwerken", correct:false},
    {text:"Ontwerpen van hardware", correct:false},
    {text:"Gebruikers trainen", correct:false}]},
  { question: "Wat betekent 'exploit' in cybersecurity?", answers: [
    {text:"Een code die misbruik maakt van een kwetsbaarheid", correct:true},
    {text:"Een antivirusprogramma", correct:false},
    {text:"Een firewallregel", correct:false},
    {text:"Een netwerkprotocol", correct:false}]},
  { question: "Wat doet een pentester?", answers: [
    {text:"Test systemen op kwetsbaarheden met toestemming", correct:true},
    {text:"Schrijft malware om bedrijven aan te vallen", correct:false},
    {text:"Beheert servers", correct:false},
    {text:"Installeert back-ups", correct:false}]},
  { question: "Wat betekent 'reconnaissance' in hacking?", answers: [
    {text:"Verzamelen van informatie over een doelwit", correct:true},
    {text:"Een firewall configureren", correct:false},
    {text:"Back-ups herstellen", correct:false},
    {text:"Data versleutelen", correct:false}]},
  { question: "Wat is een payload?", answers: [
    {text:"De schadelijke code die wordt uitgevoerd na een exploit", correct:true},
    {text:"Een antivirusdefinitie", correct:false},
    {text:"Een bestand met wachtwoorden", correct:false},
    {text:"Een netwerkpoort", correct:false}]},
  { question: "Wat is privilege escalation?", answers: [
    {text:"Verkrijgen van hogere rechten op een systeem", correct:true},
    {text:"Het blokkeren van gebruikers", correct:false},
    {text:"Het resetten van een wachtwoord", correct:false},
    {text:"Het scannen van netwerken", correct:false}]},
  { question: "Wat is brute-forcing?", answers: [
    {text:"Systematisch wachtwoorden raden", correct:true},
    {text:"Data versleutelen met brute keys", correct:false},
    {text:"Firewalls omzeilen met malware", correct:false},
    {text:"Gebruikers uitschakelen", correct:false}]},
  { question: "Wat is het doel van een keylogger?", answers: [
    {text:"Registreren van toetsaanslagen", correct:true},
    {text:"Encryptie versterken", correct:false},
    {text:"Beveiliging testen van netwerken", correct:false},
    {text:"RAM optimaliseren", correct:false}]},
  { question: "Wat is een botnet?", answers: [
    {text:"Een netwerk van geïnfecteerde computers", correct:true},
    {text:"Een netwerk van firewalls", correct:false},
    {text:"Een systeem voor veilige communicatie", correct:false},
    {text:"Een antivirusprogramma", correct:false}]},
  { question: "Wat is een zero-day exploit?", answers: [
    {text:"Een kwetsbaarheid zonder beschikbare patch", correct:true},
    {text:"Een aanval op een dagserver", correct:false},
    {text:"Een software-update", correct:false},
    {text:"Een phishingmail", correct:false}]},
  { question: "Wat is privilege escalation?", answers: [
    {text:"Een techniek om hogere rechten te krijgen", correct:true},
    {text:"Het minimaliseren van toegangsrechten", correct:false},
    {text:"Het versleutelen van data", correct:false},
    {text:"Het afsluiten van poorten", correct:false}]},
  { question: "Wat doet een Red Team oefening?", answers: [
    {text:"Simuleert een echte aanval op een organisatie", correct:true},
    {text:"Maakt firewallregels aan", correct:false},
    {text:"Update antivirus", correct:false},
    {text:"Trainen van helpdeskmedewerkers", correct:false}]},
  { question: "Wat betekent 'phishing test' in een Red Hat context?", answers: [
    {text:"Test of medewerkers nep-mails herkennen", correct:true},
    {text:"Een aanval op routers", correct:false},
    {text:"Het genereren van certificaten", correct:false},
    {text:"Een netwerkstress test", correct:false}]},
  { question: "Wat doet een RAT (Remote Access Trojan)?", answers: [
    {text:"Geeft aanvaller controle over een systeem", correct:true},
    {text:"Verwijdert malware", correct:false},
    {text:"Verhoogt netwerkbeveiliging", correct:false},
    {text:"Slaat logbestanden op", correct:false}]},
  { question: "Wat is social engineering?", answers: [
    {text:"Mensen manipuleren om toegang te krijgen", correct:true},
    {text:"Het hacken van netwerken via scripts", correct:false},
    {text:"Het beheren van data", correct:false},
    {text:"Het maken van back-ups", correct:false}]},
  { question: "Wat is 'ethical hacking'?", answers: [
    {text:"Hackers die systemen testen met toestemming", correct:true},
    {text:"Illegaal hacken van systemen", correct:false},
    {text:"Social media aanvallen", correct:false},
    {text:"Bedrijven saboteren", correct:false}]},
  { question: "Wat is een 'attack vector'?", answers: [
    {text:"De manier waarop een aanval plaatsvindt", correct:true},
    {text:"Een antiviruscomponent", correct:false},
    {text:"Een firewalltype", correct:false},
    {text:"Een back-upstrategie", correct:false}]},
  { question: "Wat betekent 'hash cracking'?", answers: [
    {text:"Het achterhalen van wachtwoorden uit gehashte waarden", correct:true},
    {text:"Het scannen van netwerkpakketten", correct:false},
    {text:"Het testen van antivirussoftware", correct:false},
    {text:"Het installeren van updates", correct:false}]},
  { question: "Wat doet een exploit framework zoals Metasploit?", answers: [
    {text:"Automatiseert pentesting en exploits", correct:true},
    {text:"Verwijdert malware", correct:false},
    {text:"Verstuurt beveiligde e-mails", correct:false},
    {text:"Bewaakt wachtwoorden", correct:false}]},
  { question: "Wat is OSINT?", answers: [
    {text:"Open Source Intelligence – info verzamelen uit openbare bronnen", correct:true},
    {text:"Offline System Integration", correct:false},
    {text:"Operating Security Interface", correct:false},
    {text:"Overheid Systeem Interne Netwerk", correct:false}]}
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