// === 요소 참조 ===
const startPage   = document.querySelector("#start-page");
const qnaPage     = document.querySelector("#qna-page");
const resultPage  = document.querySelector("#result-page");
const startButton = document.querySelector("#start-btn");
const progress    = document.querySelector("#progress");
const questionTitle = document.querySelector("#question-title");
const answerBox     = document.querySelector("#answer-box");
const resultTitle   = document.querySelector("#result-title");
const resultImg     = document.querySelector("#result-img");
const resultDesc    = document.querySelector("#result-desc");

// 새로 추가된 버튼
const retryBtn      = document.querySelector("#retry-btn");
const retryMidBtn   = document.querySelector("#retry-mid-btn");

// 초기 결과 화면 플레이스홀더 저장(리셋 용)
const DEFAULT_RESULT = {
  title: "결과 이름",
  img: resultImg.src,
  desc: "결과 설명이 여기에 들어갑니다.",
};

// === 질문/결과 데이터 ===
const questions = [
  {
    q: "나는 협동하는 것이 좋다.",
    a: [
      { text: "예", type: ["mid", "jg", "sup"] },
      { text: "아니오", type: ["top", "adc"] },
    ],
  },
  {
    q: "나는 반응속도가 좋은 편이다",
    a: [
      { text: "예", type: ["top", "adc"] },
      { text: "아니오", type: ["mid", "jg", "sup"] },
    ],
  },
  {
    q: "게임을 하는데 있어서 나의 장점은 무엇인가요?",
    a: [
      { text: "강인한 멘탈", type: ["top", "adc"] },
      { text: "두뇌를 이용한 수싸움", type: ["mid", "jg", "sup"] },
      { text: "남에게 맞춰주는 센스", type: ["jg", "sup"] },
    ],
  },
  {
    q: "게임이 불리한 이유는?",
    a: [
      { text: "나 때문이다", type: ["sup", "jg"] },
      { text: "나 말고 다른 사람 때문이다", type: ["top", "adc", "mid"] },
    ],
  },
  {
    q: "게임을 하는데 있어서 제일 재미난 요소는?",
    a: [
      { text: "승패와 상관없이 내가 잘하는 것", type: ["top", "adc"] },
      { text: "내가 잘하던 못하던 이기는 것", type: ["jg", "mid", "sup"] },
    ],
  },
  {
    q: "나는 게임을 할 때 어떤 성향의 사람인가?",
    a: [
      { text: "고독함을 즐긴다", type: ["top"] },
      { text: "싸움을 즐긴다", type: ["jg"] },
      { text: "지휘자이고 싶다", type: ["mid"] },
      { text: "주인공이 되고 싶다", type: ["adc"] },
      { text: "팀원들을 돕고 싶다", type: ["sup"] },
    ],
  },
];

const results = {
  top: {
    title: "탑",
    description:
      "상남자 고독의 라인으로, 피지컬적인 면도 있어야하고 마이웨이적 성향이 강하다",
    image: "./images/top.jpg",
  },
  jg: {
    title: "정글",
    description:
      "게임 내에서 영향력이 제일 큰 라인으로, 똑똑한 플레이를 항상 선보여야 한다",
    image: "./images/jg.webp",
  },
  mid: {
    title: "미드",
    description:
      "황제의 라인으로, 내가 주인공이다 라는 마인드로 게임을 전두지휘 해야한다.",
    image: "./images/mid.webp",
  },
  adc: {
    title: "원딜",
    description:
      "팀의 최후의 보루이다. 섬세한 컨트롤이 필요하며 엄청난 반응속도와 피지컬이 요구되는, 팀의 공격을 담당한다. 다른 라인과 다르게 서폿과 2대2로 라인전을 진행한다.",
    image: "./images/adc.webp",
  },
  sup: {
    title: "서폿",
    description:
      "아군을 보조하는 역할로 사실상 롤에 있어서 제일 중요한 라인이다. 허나, 대부분의 사람들은 서폿의 중요성을 망각한다.",
    image: "./images/sup.jpg",
  },
};

// === 진행 상태 ===
let qnaIndex = 0;
const score = { top: 0, jg: 0, mid: 0, adc: 0, sup: 0 };

// === 유틸: 리셋 함수 ===
function resetTest() {
  qnaIndex = 0;
  for (const key in score) score[key] = 0;
  progress.style.width = "0%";
  answerBox.innerHTML = "";

  // 결과 화면 내용 초기화
  resultTitle.textContent = DEFAULT_RESULT.title;
  resultImg.src = DEFAULT_RESULT.img;
  resultDesc.textContent = DEFAULT_RESULT.desc;

  // 화면 전환
  resultPage.classList.remove("active");
  qnaPage.classList.remove("active");
  startPage.classList.add("active");
  // 스크롤 상단 이동(모바일 대비)
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// === 시작 버튼 ===
startButton.addEventListener("click", () => {
  startPage.classList.remove("active");
  qnaPage.classList.add("active");
  goNext(qnaIndex);
});

// === 질문 렌더링 ===
function goNext(index) {
  if (index === questions.length) {
    goResult();
    return;
  }

  questionTitle.textContent = questions[index].q;
  answerBox.innerHTML = "";

  questions[index].a.forEach((answer) => {
    const answerButton = document.createElement("button");
    answerButton.classList.add("btn", "answer-btn");
    answerButton.textContent = answer.text;
    answerBox.appendChild(answerButton);

    answerButton.addEventListener("click", () => {
      answer.type.forEach((type) => { score[type] += 1; });
      goNext(index + 1);
    });
  });

  progress.style.width = ((index + 1) / questions.length) * 100 + "%";
}

// === 결과 계산/표시 ===
function goResult() {
  qnaPage.classList.remove("active");
  resultPage.classList.add("active");

  const name = ["top", "jg", "mid", "adc", "sup"];
  let max = -1;
  let finalType = "top";
  name.forEach((n) => {
    if (score[n] > max) { max = score[n]; finalType = n; }
  });

  const result = results[finalType];
  resultTitle.textContent = result.title;
  resultImg.src = result.image;
  resultDesc.textContent = result.description;
}

// === 다시하기 버튼들 ===
retryBtn.addEventListener("click", resetTest);
retryMidBtn.addEventListener("click", resetTest);
