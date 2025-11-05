// --- 20 Cybersecurity-vragen ---
const questions = [
  { question: "Wat betekent de afkorting 'VPN'?", answers: [{text:"Virtual Private Network", correct:true},{text:"Verified Personal Number", correct:false},{text:"Virtual Protected Node", correct:false},{text:"Visual Private Net", correct:false}]},
  { question: "Wat doet antivirussoftware?", answers: [{text:"Beschermt tegen schadelijke software", correct:true},{text:"Verhoogt de internetsnelheid", correct:false},{text:"Verbetert de beeldkwaliteit", correct:false},{text:"Slaat wachtwoorden automatisch op", correct:false}]},
  { question: "Wat is phishing?", answers: [{text:"Een poging om persoonlijke gegevens te stelen via nepberichten", correct:true},{text:"Het hacken van een wifi-netwerk", correct:false},{text:"Een vorm van dataversleuteling", correct:false},{text:"Een manier om software te testen", correct:false}]},
  { question: "Wat is een sterk wachtwoord?", answers: [{text:"Een lang wachtwoord met cijfers, letters en symbolen", correct:true},{text:"Een wachtwoord met alleen kleine letters", correct:false},{text:"Je geboortedatum", correct:false},{text:"123456", correct:false}]},
  { question: "Wat doet tweestapsverificatie (2FA)?", answers: [{text:"Voegt een extra beveiligingslaag toe bij inloggen", correct:true},{text:"Verwijdert oude wachtwoorden automatisch", correct:false},{text:"Verbergt je IP-adres", correct:false},{text:"Verstuurt e-mails sneller", correct:false}]},
  { question: "Wat is ransomware?", answers: [{text:"Schadelijke software die bestanden gijzelt voor losgeld", correct:true},{text:"Een programma dat back-ups maakt", correct:false},{text:"Een beveiligde chatapp", correct:false},{text:"Een update voor antivirussoftware", correct:false}]},
  { question: "Wat is social engineering?", answers: [{text:"Mensen manipuleren om vertrouwelijke informatie te krijgen", correct:true},{text:"Software-ontwikkeling", correct:false},{text:"Een fysieke aanval op servers", correct:false},{text:"Het versleutelen van data", correct:false}]},
  { question: "Wat is malware?", answers: [{text:"Schadelijke software bedoeld om systemen te beschadigen", correct:true},{text:"Software voor systeemupdates", correct:false},{text:"Een veilig cloudprogramma", correct:false},{text:"Een firewallinstelling", correct:false}]},
  { question: "Wat doet een firewall?", answers: [{text:"Filtert netwerkverkeer om ongewenste toegang te blokkeren", correct:true},{text:"Verhoogt de internetsnelheid", correct:false},{text:"Slaat wachtwoorden op", correct:false},{text:"Verwijdert bestanden automatisch", correct:false}]},
  { question: "Wat is het doel van encryptie?", answers: [{text:"Gegevens onleesbaar maken voor onbevoegden", correct:true},{text:"Bestanden te verkleinen", correct:false},{text:"Gegevens sneller te verzenden", correct:false},{text:"Virussen te verwijderen", correct:false}]},
  { question: "Wat is een datalek?", answers: [{text:"Wanneer persoonlijke gegevens openbaar worden", correct:true},{text:"Een fout in een wachtwoord", correct:false},{text:"Een hardwarestoring", correct:false},{text:"Een mislukte back-up", correct:false}]},
  { question: "Wat moet je doen bij een verdacht e-mailbericht?", answers: [{text:"Niet openen en direct verwijderen", correct:true},{text:"Bijlagen downloaden", correct:false},{text:"Terugmailen met je gegevens", correct:false},{text:"Klikken op alle links", correct:false}]},
  { question: "Wat is het veiligste type wifi-versleuteling?", answers: [{text:"WPA3", correct:true},{text:"WEP", correct:false},{text:"Open netwerk", correct:false},{text:"Geen versleuteling", correct:false}]},
  { question: "Wat betekent 'ethical hacking'?", answers: [{text:"Hackers die systemen testen met toestemming", correct:true},{text:"Hackers die bedrijven aanvallen", correct:false},{text:"Illegale inbraken", correct:false},{text:"Software die automatisch hackt", correct:false}]},
  { question: "Wat is een 'brute-force-aanval'?", answers: [{text:"Een aanval waarbij alle mogelijke wachtwoorden worden geprobeerd", correct:true},{text:"Een aanval op fysieke hardware", correct:false},{text:"Een e-mailvirus", correct:false},{text:"Een DDoS-aanval", correct:false}]},
  { question: "Wat is het doel van een back-up?", answers: [{text:"Data veilig bewaren bij verlies of aanval", correct:true},{text:"Data sneller maken", correct:false},{text:"Hackers aantrekken", correct:false},{text:"Software-updates installeren", correct:false}]},
  { question: "Wat betekent 'HTTPS'?", answers: [{text:"HyperText Transfer Protocol Secure", correct:true},{text:"High Transfer Text System", correct:false},{text:"Hidden Transfer Tech Secure", correct:false},{text:"HyperTool Transfer Protection Setup", correct:false}]},
  { question: "Wat is een DDoS-aanval?", answers: [{text:"Een aanval waarbij servers overspoeld worden met verkeer", correct:true},{text:"Een aanval op wachtwoorden", correct:false},{text:"Een poging om gegevens te versleutelen", correct:false},{text:"Een e-mailfraude", correct:false}]},
  { question: "Waarom is software-updaten belangrijk?", answers: [{text:"Om beveiligingslekken te dichten", correct:true},{text:"Om reclame toe te voegen", correct:false},{text:"Om data te verwijderen", correct:false},{text:"Om opslagruimte te vergroten", correct:false}]},
  { question: "Wat is 'multi-factor authentication'?", answers: [{text:"Inloggen met meerdere vormen van verificatie", correct:true},{text:"Inloggen met één wachtwoord", correct:false},{text:"Automatisch opslaan van wachtwoorden", correct:false},{text:"Het blokkeren van internettoegang", correct:false}]}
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
