const texts = [
  "เธอแน่ใจเหรอ??",
  "ลองใหม่!",
  "นี่คือโอกาสสุดท้ายของเธอแล้ว!",
  "ลองอีกทีสิ;-;",
  "คิดดูดี ๆ แล้วลองอีกครั้งสิ?",
  "🥺🥺🥺"
];

const size = [
  { width: "150", height: "100" },
  { width: "180", height: "100" },
  { width: "250", height: "250" },
  { width: "260", height: "300" },
  { width: "275", height: "350" },
  { width: "300", height: "400" }
];

const gifContainer1 = document.querySelector(".gif-el1");
const gifContainer2 = document.querySelector(".gif-el2");
const btnSuccess = document.querySelector(".btn-success");
const btnError = document.querySelector(".btn-error");
const mainText = document.querySelector(".main-text");

let sizeState = true;
let counter = 0;

// ปุ่ม "ไม่"
btnError.addEventListener("click", () => {
  const text = texts[counter];
  counter++;
  if (counter >= texts.length) counter = 0;

  btnError.textContent = text;

  if (sizeState && counter < size.length) {
    const { width, height } = size[counter];
    btnSuccess.style.width = `${width}px`;
    btnSuccess.style.height = `${height}px`;

    if (counter >= size.length - 1) sizeState = false;
  }
});

// ปุ่ม "รับ" + ดีเลย์ 3 วิ เปิด DM Instagram
btnSuccess.addEventListener("click", () => {
  // แสดง GIF และข้อความก่อน
  gifContainer2.style.display = "block";
  gifContainer1.style.display = "none";
  mainText.textContent = "PartTime คนคุยหรอ แต่ขอเป็นตัวหลักได้มั้ยค้าบ แต้งกิ้ววนะคะ!5555555";

  // ดีเลย์ 3 วิ ก่อนเปิด DM
  setTimeout(() => {
    const username = '17842064198356640'; // <-- แทนด้วย Instagram username ของคนที่ต้องการ
    const appUrl = `instagram://user?username=${username}`;
    const webUrl = `https://www.instagram.com/direct/t/${username}/`;

    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    if (isMobile) {
      window.location.href = appUrl;
      setTimeout(() => {
        window.open(webUrl, '_blank');
      }, 1500);
    } else {
      window.open(webUrl, '_blank');
    }
  }, 2000); // <-- 3 วิ
});

const music = document.getElementById('bgMusic');
  const btn = document.getElementById('musicBtn');
  let isPlaying = false;

  btn.addEventListener('click', () => {
    if(isPlaying){
      music.pause();
      btn.textContent = "เล่นเพลง";
    } else {
      music.play().catch(() => {
        alert("เบราว์เซอร์ของคุณบล็อก autoplay ต้องกดปุ่มเล่นเอง");
      });
      btn.textContent = "หยุดเพลง";
    }
    isPlaying = !isPlaying;
  });