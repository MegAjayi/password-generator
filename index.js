/*A function that can loop through our already existing characters
using the index of the loop to add to newpassword which is actually going 
to be displayed
then using if to check if the new password is up to 12 digit in length 
and contain all categories of the character
then return the password and display the output through passwordGenEl
*/
function getRandomPassWord() {
  const chars = [
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "G",
    "H",
    "I",
    "J",
    "K",
    "L",
    "M",
    "N",
    "O",
    "P",
    "Q",
    "R",
    "S",
    "T",
    "U",
    "V",
    "W",
    "X",
    "Y",
    "Z",
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "g",
    "h",
    "i",
    "j",
    "k",
    "l",
    "m",
    "n",
    "o",
    "p",
    "q",
    "r",
    "s",
    "t",
    "u",
    "v",
    "w",
    "x",
    "y",
    "z",
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "~",
    "`",
    "!",
    "@",
    "#",
    "$",
    "%",
    "^",
    "&",
    "*",
    "(",
    ")",
    "_",
    "-",
    "+",
    "=",
    "{",
    "[",
    "}",
    "]",
    ",",
    "|",
    ":",
    ";",
    "<",
    ">",
    ".",
    "?",
    "/",
  ];
  let newPassWord = "";
  for (let i = 0; i < 12; i++) {
    let randomNum = Math.floor(Math.random() * chars.length);
    newPassWord += chars[randomNum];
  }
  return newPassWord;
}

function updatePassword() {
  let passwordGenEl = document.getElementById("passwordEl");
  let passwordGenEl2 = document.getElementById("passwordE2");
  passwordGenEl.textContent = getRandomPassWord();
  passwordGenEl2.textContent = getRandomPassWord();
}

function copyPassword() {
  const text = document.getElementById("passwordEl").innerText;
  navigator.clipboard
    .writeText(text)
    .then(() => {
      alert("copied");
    })
    .catch((err) => {
      alert("failed");
    });
}
