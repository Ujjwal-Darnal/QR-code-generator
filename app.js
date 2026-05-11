const input = document.querySelector("#Input");
const btn = document.querySelector("#btn");
const qrbox = document.querySelector(".qrbox");

// Generate QR on button click
btn.addEventListener("click", generateQr);

// Generate QR on pressing Enter key
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter"){
         generateQr();
    }
});

function generateQr() {
    let text = input.value.trim(); // removes white space

    if (text === '') {
        qrbox.textContent = "Please write something"; // plain text message
        return;
    }

    // Add a timestamp to prevent browser caching
    let url = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(text)}&t=${new Date().getTime()}`;

    qrbox.innerHTML = `<img src="${url}">`;
};

