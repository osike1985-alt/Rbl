const Lang = require("./Language");

function normalize(text) {
  return String(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function findBestMatch(text, keywordList) {
  const sortedKws = [...keywordList].sort((a, b) => b.length - a.length);
  const normalizedText = " " + text + " "; 

  for (const kw of sortedKws) {
    const normKw = normalize(kw);
    const regex = new RegExp(`(^|\\s)${normKw}(\\s|$)`, "g");
    if (regex.test(normalizedText)) {
      return kw; 
    }
  }
  return null;
}

const Parser = {
  analyze(input) {
    const text = normalize(input);
    
    let action = "CREATE"; 
    for (const [act, keywords] of Object.entries(Lang.actions)) {
      if (findBestMatch(text, keywords)) {
        action = act;
        break; 
      }
    }

    let target = null;
    for (const [tar, keywords] of Object.entries(Lang.targets)) {
      if (findBestMatch(text, keywords)) {
        target = tar;
        break; 
      }
    }
    
    if (!target) target = "BUTTON"; 

    const mods = new Set(); 
    for (const [mod, keywords] of Object.entries(Lang.modifiers)) {
      if (findBestMatch(text, keywords)) {
        mods.add(mod);
      }
    }

    if (mods.has("SIZE_BIG")) mods.delete("SIZE_SMALL");
    if (mods.has("SIZE_SMALL")) mods.delete("SIZE_BIG");
    if (mods.has("VISIBLE_ON")) mods.delete("VISIBLE_OFF");
    if (mods.has("VISIBLE_OFF")) mods.delete("VISIBLE_ON");
    if (mods.has("ANCHORED")) mods.delete("UNANCHORED");
    if (mods.has("UNANCHORED")) mods.delete("ANCHORED");

    return {
      action: action,
      target: target,
      mods: Array.from(mods),
      original: input
    };
  }
};

module.exports = Parser;
