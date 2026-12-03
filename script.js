// لإضافة صورك: ضعيها داخل مجلد images واكتبي أسماءها هنا.
const photos = [
  { file: "photo1.jpg.jpeg", caption: "احم" },
  { file: "photo2.jpg.jpeg", caption: " احم" },
  { file: "photo3.jpg.jpeg", caption: " احم" },
  { file: "photo4.jpg", caption: " احم" }
];

const grid = document.getElementById("galleryGrid");
photos.forEach((photo, index) => {
  const tile = document.createElement("div");
  tile.className = "photo-tile";
  const img = document.createElement("img");
  img.src = `images/${photo.file}`;
  img.alt = photo.caption;
  img.onerror = () => {
    tile.classList.add("placeholder-tile");
    tile.innerHTML = `<span>♡</span><b>${photo.caption}</b><small>أضيفي الصورة: ${photo.file}</small>`;
  };
  const caption = document.createElement("div");
  caption.className = "caption";
  caption.textContent = photo.caption;
  tile.append(img, caption);
  grid.appendChild(tile);
});

document.getElementById("openGift").addEventListener("click", () => {
  document.getElementById("letter").scrollIntoView({ behavior: "smooth" });
  burstHearts();
});

document.getElementById("surpriseBtn").addEventListener("click", () => {
  document.getElementById("hiddenMessage").classList.add("show");
  burstHearts();
});

const music = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicToggle");
let playing = false;
musicButton.addEventListener("click", async () => {
  if (!music.src || music.src.endsWith("/")) {
    alert("لإضافة الموسيقى: ضعي ملفًا باسم birthday.mp3 داخل المجلد الرئيسي للموقع، ثم اضغطي هنا.");
    return;
  }
  if (playing) {
    music.pause();
    musicButton.innerHTML = '♫ <span>تشغيل الموسيقى</span>';
  } else {
    try {
      await music.play();
      musicButton.innerHTML = '♫ <span>إيقاف الموسيقى</span>';
    } catch (e) {
      alert("تعذر تشغيل الملف. تأكدي من وجود birthday.mp3 في المجلد الرئيسي.");
    }
  }
  playing = !playing;
});

function burstHearts() {
  for (let i = 0; i < 18; i++) {
    const heart = document.createElement("span");
    heart.textContent = ["♡", "✦", "♥"][i % 3];
    heart.style.cssText = `position:fixed;z-index:99;left:${10 + Math.random()*80}vw;top:${35 + Math.random()*50}vh;color:#bd7880;font-size:${16 + Math.random()*22}px;pointer-events:none;animation:floatUp 2.3s ease-out forwards`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 2400);
  }
}
const style = document.createElement("style");
const heroPlaceholder = document.querySelector(".photo-placeholder");

const momImg = document.createElement("img");
momImg.src = "images/mom.jpg.jpeg";
momImg.alt = " عبير";

momImg.style.cssText = `
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
`;

momImg.onload = () => {
    heroPlaceholder.innerHTML = "";
    heroPlaceholder.appendChild(momImg);
};
  heroPlaceholder.style.background = `url("images/mom.jpg") center/cover no-repeat`;
  heroPlaceholder.style.position = "relative";
music.src = "birthday.mp3";


// رسائل الطالبات الصوتية:
// ضعي كل تسجيل داخل مجلد audio، ثم اكتبي اسمه واسم صاحبته هنا.
const voiceMessages = [
  { name: " مجهول", file: "voice1.mp3" },
  { name: "مجهول  ", file: "voice2.mp3" },
  { name: "مجهول  ", file: "voice3.mp3" },
  { name: " مجهول", file: "voice4.mp3" },
  { name: "مجهول  ", file: "voice5.mp3" },
   { name: "مجهول  ", file: "voice6.mp3" },
    { name: "مجهول  ", file: "voice7.mp3" },
     { name: "مجهول  ", file: "voice8.mp3" },
        { name: "مجهول  ", file: "voice9.mp3" },
];

const voiceList = document.getElementById("voiceList");
voiceMessages.forEach((voice, index) => {
  const card = document.createElement("div");
  card.className = "voice-card";

  const icon = document.createElement("div");
  icon.className = "voice-icon";
  icon.textContent = "♫";

  const info = document.createElement("div");
  info.className = "voice-info";
  const name = document.createElement("b");
  name.textContent = voice.name;
  const hint = document.createElement("small");
  hint.textContent = `رسالة صوتية رقم ${index + 1}`;
  info.append(name, hint);

  const audio = document.createElement("audio");
  audio.controls = true;
  audio.preload = "none";
  audio.src = `audio/${voice.file}`;
  audio.setAttribute("aria-label", `رسالة صوتية من ${voice.name}`);

  audio.addEventListener("play", () => {
    document.querySelectorAll("#voiceList audio").forEach(other => {
      if (other !== audio) other.pause();
    });
  });

  card.append(icon, info, audio);
  voiceList.appendChild(card);
});
