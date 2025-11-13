function getOtosLotteryNumbers() {
  const szamok = [];
  while (szamok.length < 5) {
    const randomSzam = Math.floor(Math.random() * 90 + 1);
    if (!szamok.includes(randomSzam)) {
      szamok.push(randomSzam);
    }
  }
  return szamok;
}

function getSortedtLotteryNumbers(tomb) {
  tomb.sort((a, b) => a - b);
  return tomb;
}

function getNumberOfHits(szamok, tippek) {
  let talalat = 0;
  for (let i = 0; i < tippek.length; i++) {
    if (szamok.includes(tippek[i])) {
      talalat++;
    }
  }
  return talalat;
}

function getMonthlyLotteryArrayNumbers() {
  
}

const otosSzamok = getOtosLotteryNumbers();
console.log(otosSzamok);

const tombRendezo = getSortedtLotteryNumbers(otosSzamok);
console.log(tombRendezo);

const talalatSzama = getNumberOfHits(otosSzamok, [3, 89, 34, 63, 88]);
console.log(talalatSzama);
