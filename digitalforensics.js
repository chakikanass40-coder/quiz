// --- 20 Digital Forensics vragen ---
const questions = [
  { question: "Wat onderzoekt digital forensics?", answers: [
    {text:"Digitale sporen van cyberincidenten", correct:true},
    {text:"Hardwareprestaties", correct:false},
    {text:"Softwarelicenties", correct:false},
    {text:"Gebruikerservaring", correct:false}]},
  { question: "Wat is een forensic image?", answers: [
    {text:"Exacte kopie van een gegevensdrager", correct:true},
    {text:"Een printscreen van een systeem", correct:false},
    {text:"Een rapport in PDF", correct:false},
    {text:"Een tijdelijk logbestand", correct:false}]},
  { question: "Wat is chain of custody?", answers: [
    {text:"Documentatie van behoud en overdracht van bewijs", correct:true},
    {text:"Encryptie van data", correct:false},
    {text:"Back-upstrategie", correct:false},
    {text:"Het herstellen van een systeem", correct:false}]},
  { question: "Wat doet een hashfunctie in forensics?", answers: [
    {text:"Verifieert dat data niet is gewijzigd", correct:true},
    {text:"Versleutelt bestanden voor transport", correct:false},
    {text:"Verwijdert malware", correct:false},
    {text:"Reduceert bestandsgrootte", correct:false}]},
  { question: "Wat is volatile data?", answers: [
    {text:"Data die verloren gaat na uitschakelen (RAM)", correct:true},
    {text:"Geëncrypteerde logs op disk", correct:false},
    {text:"Back-updata op tape", correct:false},
    {text:"Archiefbestanden", correct:false}]},
  { question: "Wat is memory forensics?", answers: [
    {text:"Analyse van gegevens in het RAM-geheugen", correct:true},
    {text:"Analyse van harde schijven", correct:false},
    {text:"Netwerktraffic inspectie", correct:false},
    {text:"Bestandsherstel van USB-sticks", correct:false}]},
  { question: "Wat is een logbestand?", answers: [
    {text:"Registratie van systeem- of applicatiegebeurtenissen", correct:true},
    {text:"Een tijdelijk cachebestand", correct:false},
    {text:"Een configuratiebestand voor antivirus", correct:false},
    {text:"Een type image-bestand", correct:false}]},
  { question: "Wat is data carving?", answers: [
    {text:"Herstellen van bestanden uit ruwe data zonder bestandssysteem", correct:true},
    {text:"Encryptie van documenten", correct:false},
    {text:"Het wissen van schijfruimte", correct:false},
    {text:"Een netwerkdetectietechniek", correct:false}]},
  { question: "Wat is de eerste stap bij een forensisch onderzoek op locatie?", answers: [
    {text:"Beveilig de plaats en voorkom wijziging van bewijs", correct:true},
    {text:"Het systeem direct herstarten", correct:false},
    {text:"Direct antivirus installeren", correct:false},
    {text:"Alle gebruikersaccounts resetten", correct:false}]},
  { question: "Wat is metadata?", answers: [
    {text:"Data over data (bv. tijd, auteur, locatie)", correct:true},
    {text:"Een type malware", correct:false},
    {text:"Een backupbestand", correct:false},
    {text:"Een firewallregel", correct:false}]},
  { question: "Wat betekent data preservation?", answers: [
    {text:"Bewaren van bewijs zonder het te wijzigen", correct:true},
    {text:"Het permanent verwijderen van data", correct:false},
    {text:"Compressie van logbestanden", correct:false},
    {text:"Versleuteling voor opslag", correct:false}]},
  { question: "Wat is disk imaging?", answers: [
    {text:"Sector-voor-sector kopiëren van een schijf", correct:true},
    {text:"Formatteren van een schijf", correct:false},
    {text:"Bestandscompressie", correct:false},
    {text:"Het partitioneren van disks", correct:false}]},
  { question: "Wat doet een forensic toolkit zoals Autopsy?", answers: [
    {text:"Analyseert en indexeert digitale bewijzen", correct:true},
    {text:"Beschermt systemen tegen malware", correct:false},
    {text:"Verhoogt netwerkperformance", correct:false},
    {text:"Beheert back-ups", correct:false}]},
  { question: "Wat is timeline analysis?", answers: [
    {text:"Reconstructie van gebeurtenissen op basis van tijdstempels", correct:true},
    {text:"Het plannen van updates", correct:false},
    {text:"Een rapport voor compliance", correct:false},
    {text:"Encryptie van logs", correct:false}]},
  { question: "Wat betekent 'live acquisition'?", answers: [
    {text:"Verzamelen van data terwijl het systeem actief is", correct:true},
    {text:"Imaging van een uitgeschakelde disk", correct:false},
    {text:"Compressie van geheugen", correct:false},
    {text:"Automatische logrotatie", correct:false}]},
  { question: "Wat is een belangrijk risico bij onderzoek op een live systeem?", answers: [
    {text:"Bewijs kan per ongeluk worden gewijzigd of overschreven", correct:true},
    {text:"De schijf kan fysiek beschadigd raken door imaging", correct:false},
    {text:"Tijdstempels worden altijd automatisch hersteld", correct:false},
    {text:"Encryptie werkt alleen op live systemen", correct:false}]},
  { question: "Wat is het doel van een write-blocker tijdens acquisitie?", answers: [
    {text:"Voorkomen dat er naar het bewijsmiddel geschreven wordt", correct:true},
    {text:"Snelheid verhogen van het kopiëren", correct:false},
    {text:"Encryptie toepassen tijdens imaging", correct:false},
    {text:"Logs comprimeren", correct:false}]},
  { question: "Waarom zijn eenduidige tijdstempels belangrijk in forensics?", answers: [
    {text:"Om gebeurtenissen nauwkeurig te correleren tussen systemen", correct:true},
    {text:"Omdat tijdstempels automatisch bewijslast genereren", correct:false},
    {text:"Omdat ze back-ups versnellen", correct:false},
    {text:"Omdat ze netwerksnelheid verhogen", correct:false}]},
  { question: "Wat betekent 'recover deleted files' in forensics?", answers: [
    {text:"Bestanden herstellen die verwijderd lijken, vaak via carving", correct:true},
    {text:"Data permanent verwijderen", correct:false},
    {text:"Encryptie van verwijderde bestanden", correct:false},
    {text:"Het veranderen van bestandsmetadata", correct:false}]},
  { question: "Wat zijn anti-forensics technieken?", answers: [
    {text:"Methoden om bewijsmateriaal te verbergen of te vernietigen", correct:true},
    {text:"Methoden om logs centraal te bewaren", correct:false},
    {text:"Back-upstrategieën voor forensisch bewijs", correct:false},
    {text:"Encryptie om data te beschermen tegen diefstal", correct:false}]}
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
