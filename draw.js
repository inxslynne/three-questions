import { CARDS } from "./deck.js";

const POSITIONS = ["现状", "阻碍", "建议"];
const KNOWN_THEME_IDS = ["quick", "study", "career", "love", "choice"];

function normalizeThemeId(themeId) {
  return KNOWN_THEME_IDS.includes(themeId) ? themeId : "quick";
}

function shuffleArray(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = result[i];
    result[i] = result[j];
    result[j] = temp;
  }

  return result;
}

function getRandomOrientation() {
  return Math.random() < 0.5 ? "upright" : "reversed";
}

function getOrientationText(orientation) {
  return orientation === "upright" ? "正位" : "逆位";
}

export function drawThreeCards(themeId = "quick") {
  if (CARDS.length < 3) {
    console.warn("CARDS 数据不足，无法抽取三张牌");
    return [];
  }

  const normalizedThemeId = normalizeThemeId(themeId);
  const selectedCards = shuffleArray(CARDS).slice(0, 3);

  return selectedCards.map((card, index) => {
    const orientation = getRandomOrientation();

    return {
      ...card,
      position: POSITIONS[index],
      positionIndex: index,
      orientation,
      orientationText: getOrientationText(orientation),
      themeId: normalizedThemeId
    };
  });
}
