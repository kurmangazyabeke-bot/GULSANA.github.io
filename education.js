// Views Management
const listView = document.getElementById('lessons-list-view');
const detailView = document.getElementById('lesson-detail-view');

// Video Elements
const iframe = document.getElementById('lesson-iframe');
const progressBar = document.getElementById('lesson-progress');
const progressText = document.getElementById('progress-percentage');
const hintProgress = document.getElementById('hint-progress');
const lockedOverlay = document.getElementById('test-locked-overlay');
const lockIcon = document.querySelector('.lock-icon');

let videoWatched = false;

const iframeHtmls = {
    1: `<div style="position:relative; width:100%; height:0px; padding-bottom:73.585%"><iframe allow="fullscreen" allowfullscreen height="100%" src="https://streamable.com/e/1fqonc?" width="100%" style="border:none; width:100%; height:100%; position:absolute; left:0px; top:0px; overflow:hidden;"></iframe></div>`,
    2: `<div style="position:relative; width:100%; height:0px; padding-bottom:73.585%"><iframe allow="fullscreen" allowfullscreen height="100%" src="https://streamable.com/e/rtopus?" width="100%" style="border:none; width:100%; height:100%; position:absolute; left:0px; top:0px; overflow:hidden;"></iframe></div>`,
    3: `<div style="position:relative; width:100%; height:0px; padding-bottom:73.585%"><iframe allow="fullscreen" allowfullscreen height="100%" src="https://streamable.com/e/33o3oi?" width="100%" style="border:none; width:100%; height:100%; position:absolute; left:0px; top:0px; overflow:hidden;"></iframe></div>`,
    4: `<div style="position:relative; width:100%; height:0px; padding-bottom:73.585%"><iframe allow="fullscreen" allowfullscreen height="100%" src="https://streamable.com/e/mtstsd?" width="100%" style="border:none; width:100%; height:100%; position:absolute; left:0px; top:0px; overflow:hidden;"></iframe></div>`,
    5: `
        <div style="display: flex; gap: 2px; height: 70vh; background: #000;">
            <div style="flex: 1; position: relative;">
                <iframe allow="fullscreen" allowfullscreen style="position: absolute; width: 100%; height: 100%; border: none;" src="https://streamable.com/e/7xx3zn?"></iframe>
            </div>
            <div style="flex: 1; position: relative;">
                <iframe allow="fullscreen" allowfullscreen style="position: absolute; width: 100%; height: 100%; border: none;" src="https://streamable.com/e/nimaz9?"></iframe>
            </div>
        </div>
    `
};

const lessonTitles = {
    1: "«7-мамыр — Отан қорғаушылар күні»",
    2: "«Патриоттық тәрбие»",
    3: "«Отан — менің мақтанышым»",
    4: "«Бала-ортақ жауапкершілік» ата-аналар жиналысы",
    5: "«Менің тату отбасым» ата-аналар жиналысы"
};

const lessonObjectives = {
    1: "Оқушыларға 7-мамыр Отан қорғаушылар күнінің маңызын түсіндіру, еліміздің Қарулы Күштері туралы толық мағлұмат беру. Оқушылардың бойында патриоттық сезімді, батылдық пен ерлікті қалыптастыру.",
    2: "Жас ұрпақтың санасына Отанға деген шексіз махаббат пен құрмет сезімін ұялату. Еліміздің тарихын, мәдениетін, тілі мен ділін қадірлейтін саналы азамат тәрбиелеу.",
    3: "Оқушыларға тәуелсіз еліміздің жетістіктерін насихаттау, әрбір азаматтың мемлекет дамуына қосатын үлесі туралы ой қозғау. Тәуелсіз Қазақстанның азаматы болу – үлкен мәртебе екенін түсіндіру.",
    4: "Ата-аналар мен мектеп арасындағы ынтымақтастықты нығайту, бала тәрбиесіндегі ортақ жауапкершілікті ұғындыру және отбасындағы қолайлы психологиялық ортаның маңыздылығын талқылау.",
    5: "Отбасындағы татулық пен сыйластықтың маңызын көрсету. Бала үшін ата-ананың үлгі екенін түсіндіру және отбасылық құндылықтарды дәріптеу."
};

const lessonTopics = {
    1: [
        {
            title: "Қазақстан Республикасы Қарулы Күштерінің құрылу тарихы",
            content: "1992 жылғы 7 мамырда Тұңғыш Президент Нұрсұлтан Назарбаевтың Жарлығымен Қазақстан Республикасының Қарулы Күштері құрылды. Бұл күн – тәуелсіз мемлекетіміздің қорғаныс қабілетінің негізі қаланған тарихи сәт. Бүгінде Қарулы Күштер құрлық әскерлерінен, әуе қорғаныс күштерінен және әскери-теңіз күштерінен тұратын қуатты қалқанға айналды."
        },
        {
            title: "Отан алдындағы азаматтық борыш және жауапкершілік",
            content: "Отанды қорғау – тек әскери адамдардың ғана емес, әрбір азаматтың қасиетті борышы. Ол бейбіт күнде адал еңбек етуден, ел заңдарын құрметтеуден және қоғам игілігіне үлес қосудан басталады. Патриот болу – еліңнің жетістігіне қуану және қиындығына ортақтаса білу."
        },
        {
            title: "Батыр бабаларымыз бен қазіргі заман қаһармандарының ерліктері",
            content: "Біздің тарихымыз – ерлікке толы шежіре. Бөгенбай, Қабанбай, Райымбек сынды батырлардан бастап, Екінші дүниежүзілік соғыстағы Бауыржан Момышұлы, Әлия Молдағұлова, Мәншүк Мәметовалардың ерліктері ұрпаққа үлгі. Ал бейбіт күнде өрт сөндірушілер, құтқарушылар, дәрігерлер мен шекарашылардың күнделікті қажырлы еңбегі – нағыз қазіргі заманғы ерліктің көрінісі."
        },
        {
            title: "Бейбітшілік пен қауіпсіздіктің құндылығы",
            content: "Тәуелсіз Қазақстан әлемде бейбітшілік сүйгіш мемлекет ретінде танылды. Семей ядролық полигонын жабуымыз – адамзат тарихындағы үлкен қадам. Бейбіт өмір – біздің ең үлкен байлығымыз, оны көздің қарашығындай сақтау баршамыздың міндетіміз."
        }
    ],
    2: [
        {
            title: "«Патриот» ұғымының шынайы мағынасы",
            content: "Патриотизм тек сөзбен емес, іспен дәлелденетін қасиет. Нағыз патриот өз елінің тарихын, тілін, мәдениетін терең біледі және құрметтейді. Бұл туған жерді сүюмен қатар, оның кемшіліктерін жоюға және болашағын жарқын етуге атсалысу дегенді білдіреді."
        },
        {
            title: "Туған жердің тарихы мен ұлттық құндылықтар",
            content: "Әрбір азамат өзінің шыққан тегін, ұлттық дәстүрін білуі тиіс. Біздің ұлттық құндылықтарымыз – қонақжайлылық, үлкенге құрмет, кішіге ізет. Бұл құндылықтар ғасырлар бойы қалыптасып, ұлтымыздың рухани діңгегіне айналған."
        },
        {
            title: "Мемлекеттік рәміздерге деген құрмет және оларды қастерлеу",
            content: "Ту, Елтаңба және Әнұран – мемлекеттігіміздің мызғымас белгілері. Көк туымыз желбірегенде немесе Әнұран ойналғанда әрбір қазақстандықтың кеудесін мақтаныш кернеуі тиіс. Рәміздерді құрметтеу – мемлекетті құрметтеудің басты көрінісі."
        },
        {
            title: "Қоғамдағы бірлік пен ынтымақтың маңызы",
            content: "Қазақстан – көпұлтты мемлекет. Жүзден аса ұлт өкілдерінің тату-тәтті өмір сүруі – біздің басты жетістігіміз. «Ырыс алды – ынтымақ» дегендей, қоғамдағы бейбітшілік пен келісім ел дамуының кепілі болып табылады."
        }
    ],
    3: [
        {
            title: "Тәуелсіз Қазақстанның жаһандық жетістіктері мен беделі",
            content: "Тәуелсіздік жылдарында Қазақстан әлемдік қоғамдастықтың толыққанды мүшесі атанды. БҰҰ, ЕҚЫҰ сияқты беделді ұйымдарға төрағалық етуіміз, әлемдік және дәстүрлі діндер көшбасшыларының съездерін өткізуіміз – еліміздің халықаралық аренадағы биік беделінің айғағы."
        },
        {
            title: "Туған елдің табиғаты мен байлығы",
            content: "Қазақстанның табиғаты өте бай әрі алуан түрлі. Алтайдың асқар шыңдарынан бастап Каспийдің көк толқындарына дейінгі кең байтақ даламыз – баға жетпес байлығымыз. Бұл байлықты қорғау және болашақ ұрпаққа таза күйінде табыстау экологиялық мәдениетімізге байланысты."
        },
        {
            title: "Жастардың жарқын болашағы мен білімнің маңызы",
            content: "Мемлекеттің болашағы – білімді жастардың қолында. Заманауи технологияларды меңгерген, бірнеше тіл білетін, бәсекеге қабілетті ұрпақ қана елімізді дамыған мемлекеттердің қатарына қоса алады. Сондықтан бүгінгі сапалы білім – ертеңгі мықты мемлекеттің кепілі."
        },
        {
            title: "Отанды көркейтуге бағытталған әр адамның жеке үлесі",
            content: "Елдің дамуы тек үкіметтің ғана емес, әрбір азаматтың жұмысына байланысты. Сіздің бүгінгі жақсы оқығаныңыз, мектептегі тәртібіңіз және көшеге қоқыс тастамауыңыз – Отанды көркейтуге қосқан нақты үлесіңіз. Үлкен істер кішкентай қадамдардан басталады."
        }
    ],
    4: [
        {
            title: "Мектеп пен ата-ана ынтымақтастығы",
            content: "Баланың толыққанды дамуы үшін мектеп мұғалімдері мен ата-аналардың тығыз байланыста болуы өте маңызды. Ортақ мақсат – баланың сапалы білім алып, саналы ұрпақ болып өсуі."
        },
        {
            title: "Отбасындағы психологиялық климат",
            content: "Отбасындағы жылулық пен түсіністік баланың сабаққа деген ынтасын арттырып, оның мінез-құлқының дұрыс қалыптасуына тікелей әсер етеді. Ата-ананың қолдауы – бала үшін ең мықты мотивация."
        },
        {
            title: "Баланың виртуалды әлемі және қауіпсіздік",
            content: "Қазіргі цифрлық заманда балалардың ғаламтордағы қауіпсіздігін қамтамасыз ету басты назарда болуы тиіс. Ата-ана баланың телефонмен және әлеуметтік желілермен қанша уақыт өткізетінін дұрыс бақылауы қажет."
        },
        {
            title: "Оқу үлгеріміндегі ата-ананың рөлі",
            content: "Баланың үй тапсырмасын орындауын қадағалау және оған бағыт-бағдар беру – тек мұғалімнің ғана емес, ата-ананың да тікелей жауапкершілігі. Бірлескен еңбек қана жоғары нәтиже береді."
        }
    ],
    5: [
        {
            title: "Отбасы – шағын мемлекет",
            content: "Мемлекеттің беріктігі отбасынан басталады. Үйдегі татулық пен түсіністік баланың психологиялық саулығының негізі."
        },
        {
            title: "Ата-ананың жеке үлгісі",
            content: "Бала сөзбен емес, іспен тәрбиеленеді. Ата-ананың бір-біріне деген сыйластығы бала үшін ең басты өмірлік сабақ."
        },
        {
            title: "Отбасылық дәстүрлер",
            content: "Бірге ас ішу, демалыс күндерін бірге өткізу сияқты кішкентай дәстүрлер отбасы мүшелерін жақындата түседі."
        },
        {
            title: "Қиындықтарды бірге жеңу",
            content: "Кез келген отбасында болатын келіспеушіліктерді ашумен емес, ақылмен және кешіріммен шешудің жолдары."
        }
    ]
};

// Correct answers for the test
const correctAnswers = {
    q1: 'b',
    q2: 'a',
    q3: 'c'
};

function openLesson(id) {
    // Hide list, show detail
    listView.classList.remove('active-view');
    setTimeout(() => {
        listView.style.display = 'none';
        detailView.style.display = 'block';
        setTimeout(() => {
            detailView.classList.add('active-view');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 50);
    }, 500);

    // Update Detail View Content
    if(iframeHtmls[id]) {
        document.getElementById('dynamic-video-container').innerHTML = iframeHtmls[id];
        document.getElementById('detail-title').innerText = lessonTitles[id];
        document.getElementById('detail-objective').innerText = lessonObjectives[id];
        
        const topicsHtml = lessonTopics[id].map(topic => 
            `<div class="lecture-block" style="background: rgba(255,255,255,0.6); padding: 15px 20px; border-radius: 12px; margin-bottom: 15px; border-left: 4px solid var(--color-blue);">
                <h4 style="color:var(--color-blue); margin-bottom: 8px; font-size: 1.1rem;"><i class="fa-solid fa-book-open"></i> ${topic.title}</h4>
                <p style="color:var(--text-main); line-height: 1.6;">${topic.content}</p>
            </div>`
        ).join('');
        document.getElementById('detail-topics').innerHTML = topicsHtml;
    }

    // Reset video and test state
    resetLessonState();
    
    // Auto-unlock test after 5 seconds since we cannot natively track Streamable iframes
    setTimeout(() => {
        unlockTest();
    }, 5000);
}

function closeLesson() {
    // Hide detail, show list
    detailView.classList.remove('active-view');
    setTimeout(() => {
        detailView.style.display = 'none';
        listView.style.display = 'block';
        setTimeout(() => {
            listView.classList.add('active-view');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 50);
    }, 500);
    
    // Stop iframe video by clearing html
    document.getElementById('dynamic-video-container').innerHTML = '';
}

function switchTab(tabId) {
    // Update tab buttons
    document.querySelectorAll('.lesson-tab').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Update tab content
    document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
    document.getElementById('tab-' + tabId).classList.add('active');
}

function resetLessonState() {
    videoWatched = false;
    progressBar.style.width = '0%';
    progressText.innerText = '0%';
    hintProgress.innerText = '0%';
    
    // Lock test
    lockedOverlay.style.display = 'flex';
    setTimeout(() => lockedOverlay.style.opacity = '1', 10);
    lockIcon.classList.remove('text-green', 'fa-lock-open');
    lockIcon.classList.add('fa-lock');
    lockIcon.parentElement.querySelector('h3').innerText = 'Тест жабық';

    resetTest();
}

// Removed old video.addEventListener code since we use iframes now.
// Test unlocks automatically in openLesson() due to cross-origin iframe limitations.

function unlockTest() {
    if(videoWatched) return;
    videoWatched = true;
    
    progressBar.style.width = '100%';
    progressText.innerText = '100% (Аяқталды)';
    progressText.style.color = 'var(--color-green)';
    
    const userJson = localStorage.getItem('currentUser');
    if(!userJson) {
        lockIcon.classList.remove('fa-lock');
        lockIcon.classList.add('fa-user-lock', 'text-orange');
        lockIcon.parentElement.querySelector('h3').innerText = 'Авторизация қажет';
        lockIcon.parentElement.querySelector('p').innerHTML = 'Тестті тапсыру үшін <a href="auth.html" style="color:var(--color-blue);text-decoration:underline;">жүйеге кіріңіз</a>.';
        return;
    }
    
    // Change lock visually before fading out
    lockIcon.classList.remove('fa-lock');
    lockIcon.classList.add('fa-lock-open', 'text-green');
    lockIcon.parentElement.querySelector('h3').innerText = 'Тест ашылды!';
    lockIcon.parentElement.querySelector('p').innerText = 'Сәттілік тілейміз.';

    // Fade out overlay
    setTimeout(() => {
        lockedOverlay.style.opacity = '0';
        setTimeout(() => {
            lockedOverlay.style.display = 'none';
        }, 500);
    }, 1500);
    
    // Track Activity
    const title = document.querySelector('.lesson-detail-header h2')?.innerText || 'Сабақ';
    trackActivity('video', title, 'Толық қаралды');
}

// Test Logic
function submitTest() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    if (!q1 || !q2 || !q3) {
        alert("Барлық сұрақтарға жауап беріңіз!");
        return;
    }

    let score = 0;
    if (q1.value === correctAnswers.q1) score++;
    if (q2.value === correctAnswers.q2) score++;
    if (q3.value === correctAnswers.q3) score++;

    // Hide quiz content, show results
    document.getElementById('quiz-content').style.display = 'none';
    const resultDiv = document.getElementById('quiz-result');
    resultDiv.style.display = 'block';
    
    document.getElementById('score-text').innerText = `${score}/3`;
    
    const msg = document.getElementById('result-message');
    const desc = document.getElementById('result-desc');
    
    if (score === 3) {
        msg.innerText = "Керемет нәтиже!";
        msg.className = "text-green mt-20";
        desc.innerText = "Сіз материалды өте жақсы меңгердіңіз. Жарайсыз!";
    } else if (score === 2) {
        msg.innerText = "Жақсы нәтиже!";
        msg.className = "text-blue mt-20";
        desc.innerText = "Жақсы, бірақ кейбір тақырыптарды қайталап жіберген артық болмайды.";
    } else {
        msg.innerText = "Қайталау қажет";
        msg.className = "text-purple mt-20";
        desc.innerText = "Бейнесабақты қайтадан мұқият көріп шығуға кеңес береміз.";
    }

    // Save to local storage
    const title = document.querySelector('.lesson-detail-header h2')?.innerText || 'Тест';
    trackActivity('test', title, 'Тест тапсырылды', `${score}/3`);
}

function resetTest() {
    // Uncheck all radios
    document.querySelectorAll('input[type="radio"]').forEach(radio => radio.checked = false);
    
    // Reset view
    document.getElementById('quiz-result').style.display = 'none';
    document.getElementById('quiz-content').style.display = 'block';
}

// Activity Tracking (Local to Education Page)
function trackActivity(type, title, details, score = null) {
    const userJson = localStorage.getItem('currentUser');
    if(!userJson) return;
    const user = JSON.parse(userJson);
    if(user.role !== 'student') return; // Only track students

    let activities = JSON.parse(localStorage.getItem('activities')) || [];
    
    activities.unshift({
        id: Date.now(),
        userEmail: user.email,
        userName: user.name,
        type: type, 
        title: title,
        details: details,
        score: score,
        dateString: new Date().toLocaleString('kk-KZ', { hour12: false }),
        timestamp: Date.now()
    });
    
    if(activities.length > 200) activities.pop();
    
    localStorage.setItem('activities', JSON.stringify(activities));
}
