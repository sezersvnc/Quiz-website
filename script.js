
// VERİ YAPISI (Array of Objects)


const sorular = [
    {
        soru: "JavaScript hangi tür bir dildir?",
        secenekler: ["Backend dili", "Programlama dili", "Veritabanı", "İşletim sistemi"],
        dogruCevap: 1
    },
    {
        soru: "CSS ne için kullanılır?",
        secenekler: ["Veritabanı yönetimi", "Stil ve tasarım", "Sunucu yönetimi", "API yazmak"],
        dogruCevap: 1
    },
    {
        soru: "HTML neyin kısaltmasıdır?",
        secenekler: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks Text Mode Language"],
        dogruCevap: 0
    },
    {
        soru: "ES6'da değişken tanımlamak için hangi anahtar kelime kullanılır?",
        secenekler: ["var", "int", "let", "define"],
        dogruCevap: 2
    }
];


// DOM SEÇİMLERİ


const startBtn = document.getElementById("start-btn");
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const questionNumber = document.getElementById("question-number");
const scoreBoard = document.getElementById("score-board");
const finalScore = document.getElementById("final-score");


// DEĞİŞKENLER


let mevcutSoruIndex = 0;
let toplamPuan = 0;


// SINAVI BAŞLAT


startBtn.addEventListener("click", function () {
    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    soruyuYukle();
});


//SORUYU YÜKLE


function soruyuYukle() {

    const mevcutSoru = sorular[mevcutSoruIndex];

    questionText.innerText = mevcutSoru.soru;
    questionNumber.innerText = `Soru ${mevcutSoruIndex + 1}/${sorular.length}`;
    scoreBoard.innerText = `Puan: ${toplamPuan}`;

    optionsContainer.innerHTML = "";

    mevcutSoru.secenekler.forEach(function (secenek, index) {

        const button = document.createElement("button");
        button.innerText = secenek;
        button.classList.add("option-btn");

        button.addEventListener("click", function () {
            cevabiKontrolEt(index);
        });

        optionsContainer.appendChild(button);/* sayfada gozukmesi icin aktaran fonksiyon */ 
    });
}


// CEVAP KONTROL


function cevabiKontrolEt(seciliIndex) {

    const dogruIndex = sorular[mevcutSoruIndex].dogruCevap;

    const butonlar = document.querySelectorAll(".option-btn");

    butonlar.forEach(function (btn, index) {

        if (index === dogruIndex) {
            btn.classList.add("correct");
        }

        if (index === seciliIndex && seciliIndex !== dogruIndex) {
            btn.classList.add("wrong");
        }

        btn.disabled = true;
        btn.disabled = true;
    });

    if (seciliIndex === dogruIndex) {
        toplamPuan += 25; // Her soru 25 puan
    }

    setTimeout(function () {
        mevcutSoruIndex++;

        if (mevcutSoruIndex < sorular.length) {
            soruyuYukle();
        } else {
            sinaviBitir();
        }

    }, 1000);
}


//  SINAVI BİTİR


function sinaviBitir() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
    finalScore.innerText = toplamPuan;
}
