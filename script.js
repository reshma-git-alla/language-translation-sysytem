const languageNames = {
  en: "English",
  hi: "Hindi",
  fr: "French",
  es: "Spanish",
  te: "Telugu",
};

const examples = {
  "en-hi": "Hello, how are you?",
  "en-fr": "Good morning, my friend.",
  "en-es": "Thank you for your help.",
  "en-te": "What is your name?",
  "hi-en": "नमस्ते आप कैसे हैं",
  "fr-en": "bonjour mon ami",
  "es-en": "gracias por tu ayuda",
  "te-en": "నమస్తే మీరు ఎలా ఉన్నారు",
};

const phraseDictionary = {
  "en-hi": {
    "hello how are you": "नमस्ते, आप कैसे हैं?",
    "good morning": "सुप्रभात",
    "good evening": "शुभ संध्या",
    "thank you": "धन्यवाद",
    "what is your name": "आपका नाम क्या है?",
    "i am fine": "मैं ठीक हूँ",
    "how are you": "आप कैसे हैं?",
  },
  "en-fr": {
    "hello how are you": "bonjour, comment allez-vous ?",
    "good morning": "bonjour",
    "good evening": "bonsoir",
    "thank you": "merci",
    "what is your name": "comment vous appelez-vous ?",
    "i am fine": "je vais bien",
    "my friend": "mon ami",
  },
  "en-es": {
    "hello how are you": "hola, ¿como estas?",
    "good morning": "buenos dias",
    "good evening": "buenas noches",
    "thank you": "gracias",
    "what is your name": "¿como te llamas?",
    "i am fine": "estoy bien",
    "my friend": "mi amigo",
  },
  "en-te": {
    "hello how are you": "నమస్తే, మీరు ఎలా ఉన్నారు?",
    "good morning": "శుభోదయం",
    "good evening": "శుభ సాయంత్రం",
    "thank you": "ధన్యవాదాలు",
    "what is your name": "మీ పేరు ఏమిటి?",
    "i am fine": "నేను బాగున్నాను",
  },
  "hi-en": {
    "नमस्ते आप कैसे हैं": "Hello, how are you?",
    "सुप्रभात": "Good morning",
    "धन्यवाद": "Thank you",
    "मैं ठीक हूँ": "I am fine",
    "आपका नाम क्या है": "What is your name?",
  },
  "fr-en": {
    "bonjour": "Hello",
    "bonjour mon ami": "Hello, my friend",
    "merci": "Thank you",
    "je vais bien": "I am fine",
    "comment vous appelez vous": "What is your name?",
  },
  "es-en": {
    "hola como estas": "Hello, how are you?",
    "gracias": "Thank you",
    "estoy bien": "I am fine",
    "como te llamas": "What is your name?",
    "gracias por tu ayuda": "Thank you for your help.",
  },
  "te-en": {
    "నమస్తే మీరు ఎలా ఉన్నారు": "Hello, how are you?",
    "ధన్యవాదాలు": "Thank you",
    "నేను బాగున్నాను": "I am fine",
    "మీ పేరు ఏమిటి": "What is your name?",
  },
};

const wordDictionary = {
  "en-hi": {
    hello: "नमस्ते",
    hi: "नमस्ते",
    how: "कैसे",
    are: "हैं",
    you: "आप",
    good: "अच्छा",
    morning: "सुबह",
    evening: "शाम",
    thank: "धन्यवाद",
    my: "मेरा",
    friend: "मित्र",
    what: "क्या",
    is: "है",
    your: "आपका",
    name: "नाम",
    i: "मैं",
    am: "हूँ",
    fine: "ठीक",
    help: "मदद",
  },
  "en-fr": {
    hello: "bonjour",
    hi: "salut",
    how: "comment",
    are: "etes",
    you: "vous",
    good: "bon",
    morning: "matin",
    evening: "soir",
    thank: "merci",
    my: "mon",
    friend: "ami",
    what: "quel",
    is: "est",
    your: "votre",
    name: "nom",
    i: "je",
    am: "suis",
    fine: "bien",
    help: "aide",
  },
  "en-es": {
    hello: "hola",
    hi: "hola",
    how: "como",
    are: "estas",
    you: "tu",
    good: "buenos",
    morning: "dias",
    evening: "noches",
    thank: "gracias",
    my: "mi",
    friend: "amigo",
    what: "que",
    is: "es",
    your: "tu",
    name: "nombre",
    i: "yo",
    am: "estoy",
    fine: "bien",
    help: "ayuda",
    for: "por",
  },
  "en-te": {
    hello: "నమస్తే",
    hi: "నమస్తే",
    how: "ఎలా",
    are: "ఉన్నారు",
    you: "మీరు",
    good: "మంచి",
    morning: "ఉదయం",
    evening: "సాయంత్రం",
    thank: "ధన్యవాదాలు",
    my: "నా",
    friend: "స్నేహితుడు",
    what: "ఏమి",
    is: "అది",
    your: "మీ",
    name: "పేరు",
    i: "నేను",
    am: "ఉన్నాను",
    fine: "బాగున్నాను",
    help: "సహాయం",
  },
  "hi-en": {
    नमस्ते: "hello",
    आप: "you",
    कैसे: "how",
    हैं: "are",
    सुप्रभात: "good morning",
    धन्यवाद: "thank you",
    मैं: "i",
    ठीक: "fine",
    हूँ: "am",
    आपका: "your",
    नाम: "name",
    क्या: "what",
    है: "is",
  },
  "fr-en": {
    bonjour: "hello",
    salut: "hi",
    comment: "how",
    allez: "are",
    vous: "you",
    merci: "thank you",
    mon: "my",
    ami: "friend",
    je: "i",
    vais: "am",
    bien: "fine",
    nom: "name",
  },
  "es-en": {
    hola: "hello",
    como: "how",
    estas: "are",
    tu: "you",
    gracias: "thank you",
    por: "for",
    ayuda: "help",
    mi: "my",
    amigo: "friend",
    estoy: "am",
    bien: "fine",
    nombre: "name",
  },
  "te-en": {
    నమస్తే: "hello",
    మీరు: "you",
    ఎలా: "how",
    ఉన్నారు: "are",
    ధన్యవాదాలు: "thank you",
    నేను: "i",
    బాగున్నాను: "fine",
    మీ: "your",
    పేరు: "name",
    ఏమిటి: "what is",
  },
};

const sourceLanguage = document.getElementById("sourceLanguage");
const targetLanguage = document.getElementById("targetLanguage");
const sourceText = document.getElementById("sourceText");
const translatedText = document.getElementById("translatedText");
const translationMeta = document.getElementById("translationMeta");
const translateButton = document.getElementById("translateButton");
const swapButton = document.getElementById("swapButton");
const exampleButton = document.getElementById("exampleButton");

function populateLanguages() {
  const options = Object.entries(languageNames)
    .map(([code, label]) => `<option value="${code}">${label}</option>`)
    .join("");

  sourceLanguage.innerHTML = options;
  targetLanguage.innerHTML = options;
  sourceLanguage.value = "en";
  targetLanguage.value = "hi";
}

function normalizeSentence(text) {
  return text
    .toLowerCase()
    .replace(/[?!,.;:¿¡]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(text) {
  return text
    .split(/\s+/)
    .map((token) => token.trim())
    .filter(Boolean);
}

function rebuildSentence(tokens, sourceTextValue) {
  const output = tokens.join(" ").replace(/\s+([?.!,])/g, "$1");

  if (/[?]$/.test(sourceTextValue.trim())) {
    return output.endsWith("?") ? output : `${output}?`;
  }

  if (/[.]$/.test(sourceTextValue.trim())) {
    return output.endsWith(".") ? output : `${output}.`;
  }

  return output;
}

function translateSentence(text, source, target) {
  const pairKey = `${source}-${target}`;
  const normalized = normalizeSentence(text);
  const phrases = phraseDictionary[pairKey] || {};
  const words = wordDictionary[pairKey] || {};

  if (!normalized) {
    return {
      output: "",
      meta: ["No input text was provided."],
    };
  }

  if (source === target) {
    return {
      output: text,
      meta: ["Source and target language are the same, so no translation was required."],
    };
  }

  if (phrases[normalized]) {
    return {
      output: phrases[normalized],
      meta: [
        `Used direct phrase translation for ${languageNames[source]} to ${languageNames[target]}.`,
        "This gives the most natural result for known common sentences.",
      ],
    };
  }

  const tokens = tokenize(normalized);
  let translatedCount = 0;

  const translatedTokens = tokens.map((token) => {
    if (words[token]) {
      translatedCount += 1;
      return words[token];
    }

    return `[${token}]`;
  });

  return {
    output: rebuildSentence(translatedTokens, text),
    meta: [
      `Applied token-based translation for ${tokens.length} token(s).`,
      `Matched ${translatedCount} token(s) in the bilingual dictionary.`,
      "Unknown words are shown in square brackets so the system remains transparent.",
    ],
  };
}

function renderMeta(items) {
  translationMeta.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
}

function translateCurrentText() {
  const result = translateSentence(
    sourceText.value,
    sourceLanguage.value,
    targetLanguage.value
  );

  translatedText.textContent = result.output || "Your translation will appear here.";
  renderMeta(result.meta);
}

function loadExample() {
  const pairKey = `${sourceLanguage.value}-${targetLanguage.value}`;
  sourceText.value = examples[pairKey] || "Hello, how are you?";
  translateCurrentText();
}

populateLanguages();
renderMeta([
  "Choose a language pair and enter a sentence to begin.",
  "The app first checks for full phrase matches, then falls back to word-level translation.",
]);

translateButton.addEventListener("click", translateCurrentText);
exampleButton.addEventListener("click", loadExample);

swapButton.addEventListener("click", () => {
  const currentSource = sourceLanguage.value;
  sourceLanguage.value = targetLanguage.value;
  targetLanguage.value = currentSource;
  translateCurrentText();
});
