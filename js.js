// const VALID_VOUCHERS = new Set(["ABC123", "PRO2026", "VIP-ACCESS"]);
// const voucherInput = document.getElementById("voucherId");
// const checkButton = document.getElementById("checkVoucher");
// const resultEl = document.getElementById("result");

// function updateResult(message, status) {
//   resultEl.textContent = message;
//   resultEl.className = status;
// }

// function validateVoucher() {
//   const enteredId = voucherInput.value.trim();

//   if (!enteredId) {
//     updateResult("Please enter your voucher ID before checking.", "error");
//     voucherInput.focus();
//     return;
//   }

//   if (VALID_VOUCHERS.has(enteredId)) {
//     updateResult("Voucher valid. Access granted.", "success");
//   } else {
//     updateResult("Voucher invalid. Please try again or contact support.", "error");
//   }
// }

// checkButton.addEventListener("click", validateVoucher);
// voucherInput.addEventListener("keydown", event => {
//   if (event.key === "Enter") {
//     validateVoucher();
//   }
// });



console.log("--- 1 to 20 ---");
for (let i = 1; i <= 20; i++) {
    console.log(i);
}

console.log("--- Even Numbers ---");
for (let i = 2; i <= 20; i += 2) {
    console.log(i);
}

console.log("--- Odd Numbers ---");
for (let i = 1; i <= 19; i += 2) {
    console.log(i);
}

let num = Number(prompt("Enter a number:"));
for (let i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}

for (let i = 1; i <= 5; i++) {
    let row = "";
    for (let j = 1; j <= 5; j++) {
     }
    console.log(row);
}