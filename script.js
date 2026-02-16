// =================== PASSWORD ===================
const PASSWORD = "a.puncs.szelet.finom";
const loginDiv = document.getElementById("login");
const mainMenuDiv = document.getElementById("mainMenu");
const appDiv = document.getElementById("app");
const passwordInput = document.getElementById("passwordInput");
const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", () => {
  if(passwordInput.value === PASSWORD){
    loginDiv.style.display = "none";
    mainMenuDiv.style.display = "block";
  } else {
    alert("Wrong password!");
  }
});

// =================== MAIN MENU ===================
const newStoryBtn = document.getElementById("newStoryBtn");
const openStoryBtn = document.getElementById("openStoryBtn");
const toggleDarkMenu = document.getElementById("toggleDarkMenu");

const exitBtn = document.getElementById("exitBtn");

const storyTitle = document.getElementById("storyTitle");
const editor = document.getElementById("editor");
const chapterSelect = document.getElementById("chapterSelect");
const chapterNameInput = document.getElementById("chapterNameInput");
const renameChapterBtn = document.getElementById("renameChapter");
const newChapterBtn = document.getElementById("newChapter");
const count = document.getElementById("count");

let chapters = [];
let currentChapter = 0;

// =================== DARK MODE ===================
function setDarkMode(isDark){
  if(isDark){
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }
  localStorage.setItem("darkMode", isDark);
}

toggleDarkMenu.addEventListener("click", () => {
  const isDark = localStorage.getItem("darkMode") !== "true";
  setDarkMode(isDark);
});

setDarkMode(localStorage.getItem("darkMode")==="true");

// =================== WORD COUNT ===================
function updateCount(){
  const words = editor.value.trim().split(/\s+/).filter(w => w.length);
  count.textContent = words.length;
}

// =================== CHAPTER FUNCTIONS ===================
function saveChapter(){
  localStorage.setItem("chapter_" + currentChapter, editor.value);
}

function loadChapter(index){
  currentChapter = index;
  editor.value = localStorage.getItem("chapter_" + currentChapter) || "";
  chapterNameInput.value = chapters[currentChapter];
  updateCount();
}

function saveChaptersList(){
  localStorage.setItem("chapters", JSON.stringify(chapters));
}

function loadChaptersList(){
  chapters = JSON.parse(localStorage.getItem("chapters")) || ["Chapter 1"];
  updateChapterDropdown();
  loadChapter(0);
}

function updateChapterDropdown(){
  chapterSelect.innerHTML = "";
  chapters.forEach((c,i)=>{
    const option = document.createElement("option");
    option.value = i;
    option.textContent = c;
    chapterSelect.appendChild(option);
  });
  chapterSelect.value = currentChapter;
  chapterNameInput.value = chapters[currentChapter];
}

chapterSelect.addEventListener("change", () => {
  saveChapter();
  loadChapter(parseInt(chapterSelect.value));
});

newChapterBtn.addEventListener("click", () => {
  saveChapter();
  chapters.push("Chapter "+(chapters.length+1));
  saveChaptersList();
  loadChapter(chapters.length-1);
  updateChapterDropdown();
});

renameChapterBtn.addEventListener("click", () => {
  const newName = chapterNameInput.value.trim();
  if(newName){
    chapters[currentChapter] = newName;
    saveChaptersList();
    updateChapterDropdown();
  }
});

// =================== STORY TITLE ===================
storyTitle.addEventListener("input", () => {
  localStorage.setItem("storyTitle", storyTitle.value);
});

// =================== EXIT BUTTON ===================
exitBtn.addEventListener("click", () => {
  saveChapter();
  saveChaptersList();
  localStorage.setItem("storyTitle", storyTitle.value);
  appDiv.style.display = "none";
  mainMenuDiv.style.display = "block";
});

// =================== MAIN MENU BUTTONS ===================
newStoryBtn.addEventListener("click", () => {
  mainMenuDiv.style.display = "none";
  appDiv.style.display = "block";
  storyTitle.value = "";
  editor.value = "";
  chapters = ["Chapter 1"];
  currentChapter = 0;
  saveChaptersList();
  saveChapter();
  updateChapterDropdown();
  updateCount();
});

openStoryBtn.addEventListener("click", () => {
  mainMenuDiv.style.display = "none";
  appDiv.style.display = "block";
  storyTitle.value = localStorage.getItem("storyTitle") || "";
  loadChaptersList();
});

// =================== AUTO-SAVE ===================
editor.addEventListener("input", () => {
  saveChapter();
  updateCount();
});

