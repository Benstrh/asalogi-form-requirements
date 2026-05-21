///////////////////////////  1  /////////////////////////////////

// 1
// Kamu memiliki array berisi angka dari 1 sampai 100, namun satu angka hilang secara acak. Misalnya:
// [1, 2, 3, ..., 48, 49, 51, ..., 100]
// Bagaimana kamu menentukan angka yang hilang?
// Bagaimana jika ternyata dua angka yang hilang?
// [Extra] Bagaimana untuk mengetahui ada angka yang muncul lebih dari 1 kali.

// SOLUTION
// 1) MENENTUKAN ANGKA HILANG
// total jumlah dalam data array [1,.., 100] - total jumlah array sebenarnya

// example:
const n = 100;
const sumArr = (n * (n + 1)) / 2; // jumlah array [1, ..., 100]
// console.log(sumArr);

const arr = Array.from({ length: 99 }, (_, i) => (i >= 49 ? i + 2 : i + 1)); // array dengan angka yang hilang adalah 50
// console.log(arr);
const actualValue = arr.reduce((acc, num) => acc + num, 0); // jumlah array sessungguhnya
// console.log(actualValue);

const missingNumber = sumArr - actualValue;
console.log(missingNumber);

/////////////////////////////////////////////////////////////

// 2) JIKA 2 ANGKA HILANG
// membuat function untuk mendapatkan 2 atau lebih value yang hilang dari data array

// example:
const findMissingNum = function (arr = []) {
  const missingNum = []; // kita buat variable missing number

  // for loop untuk mapping setiap value dari numbers[], apabila value numbers itu tidak mempunya value dari index looping (1-100), maka kita simpan index value ke dalam array missingNum[]
  for (let i = 1; i <= 100; i++) {
    if (!arr.includes(i)) {
      missingNum.push(i);
    }
  }
  return missingNum;
};

const arr2 = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
  23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41,
  42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60,
  61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79,
  80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 97, 98, 99, 100,
];

console.log(findMissingNum(arr2));

/////////////////////////////////////////////////////////////

// 3) [Extra] Bagaimana untuk mengetahui ada angka yang muncul lebih dari 1 kali.
// Untuk mengetahui ada angka yang muncul lebih dari 1 kali dari data array, kita bisa melakukan pnegecekan ke dalam array dan menyimpan angka duplikat ke dalam sebuah variable
// example:
const arr3 = [1, 2, 3, 5, 3, 4, 6, 1, 8];
const setNumber = new Set(); // dengan set, value didalamnya bakal unique, so gabakal ada pengulangan... value set ini yang bakal kita compare dengan data array kita

const duplicateNum = [];

for (let i = 0; i < arr3.length; i++) {
  if (setNumber.has(arr3[i])) {
    duplicateNum.push(arr3[i]);
  } else {
    setNumber.add(arr3[i]);
  }
}

// console.log(setNumber);
console.log(duplicateNum);

///////////////////////////  2  /////////////////////////////////

// 2
// Diberikan daftar meeting:

// Meeting A: 09:00–10:00
// Meeting B: 09:30–11:00
// Meeting C: 11:00–12:00

// Bagaimana kamu menyimpan data ini ke dalam variable?
// Bagaimana cara kamu mendeteksi jika ada bentrok jadwal?
// [Extra] jika pengecekan ini dilakukan di dalam sebuah fungsi, rancang struktur data return value untuk memberi tahu meeting yang bentrok.

// SOLUTION
// 1) MENYIMPNA DATA DALAM VARIABLE
// Kita simpan dalam array of object,
const meetingSchedule = [
  {
    title: "Meeting A",
    start: "09:00",
    end: "10:00",
  },
  {
    title: "Meeting B",
    start: "09:30",
    end: "11:00",
  },
  {
    title: "Meeting C",
    start: "11:00",
    end: "12:00",
  },
];

/////////////////////////////////////////////////////////////

// 2) MENDETEKSI JADWAL BENTROK
// Kita bisa melakukan pengecekan dengan compare start dan end
// example:
// startA < endB && endA > startB;

const a = { start: 9, end: 10 };
const b = { start: 9.3, end: 11 };

console.log(a.start < b.end && a.end > b.start); // short circuting, true
// dari 2 value yang dicompare jika balikannya true, maka dipastikan 2 jadwal tersebut bakal bentrok, a.end > b.start

/////////////////////////////////////////////////////////////

// 3) FUNCTION UNTUK MENENTUKAN JADWAL BENTROK

const meetingConflictReminder = function (meeting1, meeting2) {
  const start1 = toMinutes(meeting1?.start);
  const end1 = toMinutes(meeting1?.end);

  const start2 = toMinutes(meeting2?.start);
  const end2 = toMinutes(meeting2?.end);

  const isBentrok = start1 < end2 && end1 > start2;

  return isBentrok ? "Jadwal Bentrok" : "Aman";
};

console.log(meetingConflictReminder(meetingSchedule[0], meetingSchedule[1]));
console.log(meetingConflictReminder(meetingSchedule[1], meetingSchedule[2]));
console.log(meetingConflictReminder(meetingSchedule[2], meetingSchedule[0]));

// helper function,
function toMinutes(time) {
  if (typeof time !== "string") return;
  const [hour, min] = time.split(":").map((t) => Number(t));
  //   console.log(hour);
  //   console.log(min);

  //   console.log(hour, min);
  return hour * 60 + min;
}

// toMinutes("19:00");
