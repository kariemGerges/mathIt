/**
 * Curriculum-driven question generation for Indiana Math K–5.
 * Every learning objective maps to at least one concrete question for quiz games.
 */

import type {
  GradeCurriculum,
  Domain,
  SkillArea,
  Subskill,
  LearningObjective,
} from "./curriculum";

export type QuestionType = "multiple-choice" | "fill-in";

export interface CurriculumQuestion {
  objectiveId: string;
  objectiveText: string;
  standardCode?: string;
  domainName: string;
  skillAreaName: string;
  subskillName: string;
  questionText: string;
  type: QuestionType;
  correctAnswer: string | number;
  options?: string[]; // for multiple-choice, including correct
}

export interface ObjectiveInScope {
  objective: LearningObjective;
  domain: Domain;
  skillArea: SkillArea;
  subskill: Subskill;
}

export interface QuizScope {
  domainId?: string;
  skillAreaId?: string;
  subskillId?: string;
}

/** Flatten curriculum to a list of objectives with their parent domain/skill/subskill. */
export function getObjectivesInScope(
  curriculum: GradeCurriculum,
  scope?: QuizScope
): ObjectiveInScope[] {
  const out: ObjectiveInScope[] = [];
  for (const domain of curriculum.domains) {
    if (scope?.domainId && domain.id !== scope.domainId) continue;
    for (const skillArea of domain.skillAreas) {
      if (scope?.skillAreaId && skillArea.id !== scope.skillAreaId) continue;
      for (const subskill of skillArea.subskills) {
        if (scope?.subskillId && subskill.id !== scope.subskillId) continue;
        for (const objective of subskill.objectives) {
          out.push({ objective, domain, skillArea, subskill });
        }
      }
    }
  }
  return out;
}

// --- Helpers for number bounds from objective text ---
function parseMaxFromText(text: string): number {
  const m = text.match(/(?:up to|to)\s*(\d+)/i) || text.match(/(\d+)\s*\./);
  return m ? parseInt(m[1], 10) : 10;
}
function parseRangeFromText(text: string): { min: number; max: number } {
  const range = text.match(/(\d+)\s*to\s*(\d+)/i) || text.match(/(\d+)\s*[-–]\s*(\d+)/);
  if (range) return { min: parseInt(range[1], 10), max: parseInt(range[2], 10) };
  const single = text.match(/(\d+)/g);
  if (single && single.length >= 2) return { min: parseInt(single[0], 10), max: parseInt(single[1], 10) };
  const upTo = text.match(/(?:up to|to)\s*(\d+)/i);
  if (upTo) return { min: 0, max: parseInt(upTo[1], 10) };
  return { min: 0, max: 10 };
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// --- Kindergarten question generators (by objective id patterns and text) ---
function generateKQuestion(
  obj: LearningObjective,
  domainName: string,
  skillAreaName: string,
  subskillName: string
): CurriculumQuestion | null {
  const id = obj.id;
  const text = obj.text;
  const max = parseMaxFromText(text);
  const range = parseRangeFromText(text);

  // Counting (k-cc-*)
  if (id.startsWith("k-cc-")) {
    if (text.includes("Count forward by ones")) {
      const start = range.max >= 20 ? randomInt(1, Math.min(15, range.max - 1)) : randomInt(1, Math.min(5, range.max - 1));
      const answer = start + 1;
      const wrong = [start, start + 2, start - 1].filter((n) => n >= 0 && n <= range.max && n !== answer);
      const options = shuffle([String(answer), ...wrong.slice(0, 3).map(String)]).slice(0, 4);
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `What number comes right after ${start}?`,
        type: "multiple-choice",
        correctAnswer: String(answer),
        options: options.length >= 2 ? options : [String(answer), String(start)],
      };
    }
    if (text.includes("Count by one from any given number")) {
      const start = randomInt(3, Math.min(15, range.max - 2));
      const answer = start + 1;
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `If you start at ${start} and count by ones, what is the next number?`,
        type: "fill-in",
        correctAnswer: answer,
      };
    }
    if (text.includes("Count forward by tens")) {
      const tens = randomInt(1, 9);
      const answer = tens * 10;
      const wrong = [tens * 10 - 10, tens * 10 + 10, (tens + 1) * 10].filter((n) => n >= 10 && n <= 100);
      const options = shuffle([String(answer), ...wrong.map(String)]).slice(0, 4);
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `When counting by tens, what number comes after ${(tens - 1) * 10}?`,
        type: "multiple-choice",
        correctAnswer: String(answer),
        options,
      };
    }
    if (text.includes("Count groups of ten")) {
      const groups = randomInt(1, 5);
      const answer = groups * 10;
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `How many are in ${groups} groups of ten?`,
        type: "fill-in",
        correctAnswer: answer,
      };
    }
    if (text.includes("Count pictures") || text.includes("Count dots") || text.includes("Count blocks")) {
      const n = randomInt(1, Math.min(max, 20));
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `How many dots are there? (Imagine ${n} dots.) Choose the number.`,
        type: "multiple-choice",
        correctAnswer: String(n),
        options: shuffle([
          String(n),
          String(n + 1),
          String(n - 1),
          String(n + 2),
        ].filter((_, i, a) => a.indexOf(_) === i && parseInt(_, 10) >= 0)).slice(0, 4),
      };
    }
    if (text.includes("ten frames") || text.includes("chart")) {
      const n = randomInt(1, Math.min(max, 30));
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `If a ten frame has ${n} filled in, how many is that?`,
        type: "fill-in",
        correctAnswer: n,
      };
    }
    if (text.includes("what number comes next") || text.includes("next number") || text.includes("complete") && text.includes("sequence")) {
      const prev = randomInt(1, Math.min(max - 1, 18));
      const answer = prev + 1;
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `What number comes next: ..., ${prev}, ___?`,
        type: "fill-in",
        correctAnswer: answer,
      };
    }
    // Default counting
    const next = randomInt(1, Math.min(10, range.max));
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `Count forward: 1, 2, 3, ___. What is the missing number?`,
      type: "fill-in",
      correctAnswer: 4,
    };
  }

  // Writing/identifying numerals (k-wr-*)
  if (id.startsWith("k-wr-")) {
    if (text.includes("Write whole numbers") || text.includes("Write the number")) {
      const n = randomInt(0, text.includes("0 to 20") ? 20 : text.includes("0 to 10") ? 10 : 5);
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `What number is written as "${n}"?`,
        type: "fill-in",
        correctAnswer: n,
      };
    }
    if (text.includes("Identify number words") || text.includes("Identify numerals")) {
      const n = randomInt(0, text.includes("20") ? 20 : text.includes("10") ? 10 : 5);
      const words: Record<number, string> = { 0: "zero", 1: "one", 2: "two", 3: "three", 4: "four", 5: "five", 6: "six", 7: "seven", 8: "eight", 9: "nine", 10: "ten" };
      const w = words[n as keyof typeof words] ?? String(n);
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `Which numeral means "${w}"?`,
        type: "multiple-choice",
        correctAnswer: String(n),
        options: shuffle([String(n), String(n + 1), String(n - 1), String(n + 2)].filter(x => parseInt(x, 10) >= 0 && parseInt(x, 10) <= 20)).slice(0, 4),
      };
    }
    if (text.includes("Represent a number of objects")) {
      const n = randomInt(1, 20);
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `If you have ${n} objects, which numeral do you write?`,
        type: "fill-in",
        correctAnswer: n,
      };
    }
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `What number is 5?`,
      type: "multiple-choice",
      correctAnswer: "5",
      options: ["3", "5", "7", "9"],
    };
  }

  // One-to-one and cardinality (k-oo-*)
  if (id.startsWith("k-oo-")) {
    if (text.includes("Say number names") || text.includes("Pair each") || text.includes("last number name") || text.includes("regardless of")) {
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: "When you count 5 objects, what does the last number you say tell you?",
        type: "multiple-choice",
        correctAnswer: "How many there are in all",
        options: shuffle(["How many there are in all", "The first object", "The order", "Nothing"]),
      };
    }
    if (text.includes("Count out a given number") || text.includes("Count out stickers")) {
      const n = randomInt(1, Math.min(max, 15));
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `How many objects should you count out when the number is ${n}?`,
        type: "fill-in",
        correctAnswer: n,
      };
    }
    if (text.includes("Show numbers on") || text.includes("Represent numbers")) {
      const n = randomInt(1, Math.min(20, max));
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `Which number is shown by ${n} objects or on a ten frame?`,
        type: "fill-in",
        correctAnswer: n,
      };
    }
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: "When we count, we say one number for each object. What is this called?",
      type: "multiple-choice",
      correctAnswer: "One-to-one",
      options: shuffle(["One-to-one", "Counting", "Adding", "Matching"]),
    };
  }

  // Subitizing (k-sub-* only in Counting & Cardinality domain)
  if (domainName === "Counting & Cardinality" && id.startsWith("k-sub-") && (id === "k-sub-1" || id === "k-sub-2" || id === "k-sub-3" || id === "k-sub-4")) {
    const n = text.includes("1 to 3") ? randomInt(1, 3) : text.includes("1 to 5") ? randomInt(1, 5) : randomInt(1, 10);
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `Without counting, how many are in a small set of ${n}? (Say the number.)`,
      type: "fill-in",
      correctAnswer: n,
    };
  }

  // Comparing quantities (k-cq-*)
  if (id.startsWith("k-cq-")) {
    const cap = text.includes("up to 20") ? 20 : text.includes("up to 10") ? 10 : 5;
    const a = randomInt(1, cap - 1);
    const b = randomInt(1, cap - 1);
    if (a === b) {
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `Are ${a} and ${a} the same amount?`,
        type: "multiple-choice",
        correctAnswer: "Yes",
        options: ["Yes", "No"],
      };
    }
    const [bigger, smaller] = a > b ? [a, b] : [b, a];
    if (text.includes("greater") || text.includes("more")) {
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `Which is greater: ${a} or ${b}?`,
        type: "multiple-choice",
        correctAnswer: String(bigger),
        options: shuffle([String(bigger), String(smaller), "Same", "Neither"]).slice(0, 4),
      };
    }
    if (text.includes("fewer") || text.includes("less")) {
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `Which is less: ${a} or ${b}?`,
        type: "multiple-choice",
        correctAnswer: String(smaller),
        options: shuffle([String(smaller), String(bigger), "Same", "Neither"]).slice(0, 4),
      };
    }
    if (text.includes("same number")) {
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `Do ${a} and ${b} have the same number?`,
        type: "multiple-choice",
        correctAnswer: a === b ? "Yes" : "No",
        options: ["Yes", "No"],
      };
    }
    if (text.includes("enough")) {
      const need = randomInt(2, 5);
      const have = randomInt(1, 6);
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `You need ${need}. You have ${have}. Do you have enough?`,
        type: "multiple-choice",
        correctAnswer: have >= need ? "Yes" : "No",
        options: ["Yes", "No"],
      };
    }
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `Which is greater: ${bigger} or ${smaller}?`,
      type: "multiple-choice",
      correctAnswer: String(bigger),
      options: [String(bigger), String(smaller), "Same"],
    };
  }

  // Addition (k-add-*)
  if (id.startsWith("k-add-")) {
    const sumMax = text.includes("sums up to 5") ? 5 : 10;
    const a = randomInt(0, sumMax - 1);
    const b = randomInt(0, sumMax - a);
    const answer = a + b;
    if (text.includes("word problem") || text.includes("sentence")) {
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `There are ${a} apples. You get ${b} more. How many in all?`,
        type: "fill-in",
        correctAnswer: answer,
      };
    }
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `${a} + ${b} = ?`,
      type: "fill-in",
      correctAnswer: answer,
    };
  }

  // Subtraction (k-sub-* in OAT — same id pattern; distinguish by domain)
  if (domainName === "Operations & Algebraic Thinking" && id.startsWith("k-sub-") && (text.includes("subtract") || text.includes("removing"))) {
    const max = text.includes("up to 5") ? 5 : 10;
    const a = randomInt(1, max);
    const b = randomInt(0, a);
    const answer = a - b;
    if (text.includes("word problem")) {
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `You have ${a} marbles. You give away ${b}. How many are left?`,
        type: "fill-in",
        correctAnswer: answer,
      };
    }
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `${a} − ${b} = ?`,
      type: "fill-in",
      correctAnswer: answer,
    };
  }

  // Real-world (k-rw-*)
  if (id.startsWith("k-rw-")) {
    if (text.includes("Add and subtract with 0")) {
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: "What is 5 + 0?",
        type: "fill-in",
        correctAnswer: 5,
      };
    }
    const a = randomInt(1, 9);
    const b = randomInt(1, 10 - a);
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `Solve: ${a} + ${b} = ?`,
      type: "fill-in",
      correctAnswer: a + b,
    };
  }

  // Decomposition (k-decomp-*)
  if (id.startsWith("k-decomp-")) {
    const n = text.includes("5") ? randomInt(2, 5) : randomInt(2, 9);
    const part = randomInt(1, n - 1);
    const other = n - part;
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `${n} can be broken into ${part} and ___. What is the missing part?`,
      type: "fill-in",
      correctAnswer: other,
    };
  }

  // Making 10 (k-m10-*)
  if (id.startsWith("k-m10-")) {
    const n = randomInt(1, 9);
    const answer = 10 - n;
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `${n} + ___ = 10. What number makes 10?`,
      type: "fill-in",
      correctAnswer: answer,
    };
  }

  // Patterns (k-pat-*)
  if (id.startsWith("k-pat-")) {
    if (text.includes("Skip-count") || text.includes("skip-count")) {
      const by = text.includes("twos") ? 2 : text.includes("fives") ? 5 : 10;
      const start = by === 2 ? randomInt(0, 4) * 2 : by === 5 ? randomInt(0, 3) * 5 : randomInt(0, 2) * 10;
      const answer = start + by;
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `When you skip-count by ${by}s, what comes after ${start}?`,
        type: "fill-in",
        correctAnswer: answer,
      };
    }
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: "What comes next in the pattern: circle, square, circle, square, ___?",
      type: "multiple-choice",
      correctAnswer: "circle",
      options: shuffle(["circle", "square", "triangle", "star"]),
    };
  }

  // Teen numbers / Base Ten (k-nbt-*)
  if (id.startsWith("k-nbt-")) {
    if (text.includes("ten") && text.includes("group") || text.includes("Model numbers 10 to 20")) {
      const teen = randomInt(11, 19);
      const ones = teen - 10;
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `${teen} is 10 + ___. What is the ones part?`,
        type: "fill-in",
        correctAnswer: ones,
      };
    }
    const teen = randomInt(11, 19);
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `How many tens and ones are in ${teen}?`,
      type: "multiple-choice",
      correctAnswer: `1 ten and ${teen - 10} ones`,
      options: shuffle([`1 ten and ${teen - 10} ones`, `0 tens and ${teen} ones`, `${teen} tens and 0 ones`, `1 ten and ${teen} ones`]),
    };
  }

  // Measurement (k-meas-*)
  if (id.startsWith("k-meas-")) {
    if (text.includes("length") || text.includes("longer") || text.includes("shorter")) {
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: "If one pencil is longer than another, which word do we use for the shorter one?",
        type: "multiple-choice",
        correctAnswer: "shorter",
        options: shuffle(["shorter", "longer", "heavier", "taller"]),
      };
    }
    if (text.includes("height") || text.includes("taller")) {
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: "Which word means 'not as tall'?",
        type: "multiple-choice",
        correctAnswer: "shorter",
        options: shuffle(["shorter", "taller", "heavier", "longer"]),
      };
    }
    if (text.includes("weight") || text.includes("heavier") || text.includes("lighter")) {
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: "Which is heavier: a feather or a book?",
        type: "multiple-choice",
        correctAnswer: "book",
        options: shuffle(["book", "feather", "same", "neither"]),
      };
    }
    if (text.includes("capacity") || text.includes("holds more")) {
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: "Which container holds more: a cup or a bucket?",
        type: "multiple-choice",
        correctAnswer: "bucket",
        options: shuffle(["bucket", "cup", "same", "neither"]),
      };
    }
    if (text.includes("temperature")) {
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: "Which feels warmer: ice or the sun?",
        type: "multiple-choice",
        correctAnswer: "sun",
        options: shuffle(["sun", "ice", "same", "neither"]),
      };
    }
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: "We compare length by saying one thing is ___ and one is short.",
      type: "multiple-choice",
      correctAnswer: "long",
      options: shuffle(["long", "short", "heavy", "light"]),
    };
  }

  // Time (k-time-*)
  if (id.startsWith("k-time-")) {
    if (text.includes("morning") || text.includes("afternoon") || text.includes("evening")) {
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: "When do we usually eat breakfast?",
        type: "multiple-choice",
        correctAnswer: "morning",
        options: shuffle(["morning", "afternoon", "evening", "night"]),
      };
    }
    if (text.includes("today") || text.includes("yesterday") || text.includes("tomorrow")) {
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: "The day before today is ___.",
        type: "multiple-choice",
        correctAnswer: "yesterday",
        options: shuffle(["yesterday", "tomorrow", "today", "week"]),
      };
    }
    if (text.includes("calendar") || text.includes("clocks")) {
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: "What do we use to measure time?",
        type: "multiple-choice",
        correctAnswer: "clocks and calendars",
        options: shuffle(["clocks and calendars", "rulers", "scales", "cups"]),
      };
    }
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: "How many hours are on a clock face?",
      type: "multiple-choice",
      correctAnswer: "12",
      options: shuffle(["12", "10", "24", "60"]),
    };
  }

  // Data (k-data-*)
  if (id.startsWith("k-data-")) {
    if (text.includes("Sort") || text.includes("Classify")) {
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: "We can sort objects by ___.",
        type: "multiple-choice",
        correctAnswer: "color, size, or shape",
        options: shuffle(["color, size, or shape", "only color", "only number", "nothing"]),
      };
    }
    if (text.includes("picture graph") || text.includes("bar graph") || text.includes("table")) {
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: "A bar graph shows ___.",
        type: "multiple-choice",
        correctAnswer: "how many",
        options: shuffle(["how many", "colors", "shapes", "time"]),
      };
    }
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: "Data can be shown in a ___.",
      type: "multiple-choice",
      correctAnswer: "table or graph",
      options: shuffle(["table or graph", "ruler", "clock", "scale"]),
    };
  }

  // Geometry (k-geo-*)
  if (id.startsWith("k-geo-")) {
    if (text.includes("Identify circles") || text.includes("Identify triangles") || text.includes("Identify squares") || text.includes("Identify rectangles")) {
      const shape = text.includes("circles") ? "circle" : text.includes("triangles") ? "triangle" : text.includes("squares") ? "square" : "rectangle";
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `A ${shape} is a shape. How many sides does a ${shape} have? (Use 0 for circle.)`,
        type: "fill-in",
        correctAnswer: shape === "circle" ? 0 : shape === "triangle" ? 3 : shape === "square" ? 4 : 4,
      };
    }
    if (text.includes("sides") || text.includes("corners") || text.includes("vertices")) {
      const n = randomInt(3, 6);
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: `A shape has ${n} sides. How many corners (vertices) does it have?`,
        type: "fill-in",
        correctAnswer: n,
      };
    }
    if (text.includes("cube") || text.includes("sphere") || text.includes("cylinder") || text.includes("3D")) {
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: "A ball is shaped like a ___.",
        type: "multiple-choice",
        correctAnswer: "sphere",
        options: shuffle(["sphere", "cube", "cylinder", "square"]),
      };
    }
    if (text.includes("inside") || text.includes("outside") || text.includes("above") || text.includes("below") || text.includes("between") || text.includes("next to")) {
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: "If something is not outside, it is ___.",
        type: "multiple-choice",
        correctAnswer: "inside",
        options: shuffle(["inside", "outside", "above", "below"]),
      };
    }
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: "How many sides does a triangle have?",
      type: "fill-in",
      correctAnswer: 3,
    };
  }

  // Fallback: every objective gets a question so nothing is missed
  const short = text.length > 80 ? text.slice(0, 77) + "…" : text;
  return {
    objectiveId: obj.id,
    objectiveText: text,
    standardCode: obj.standardCode,
    domainName,
    skillAreaName,
    subskillName,
    questionText: `Is this a learning goal? "${short}"`,
    type: "multiple-choice",
    correctAnswer: "Yes",
    options: ["Yes", "No"],
  };
}

// --- Grade 4 question generators ---
function generateGrade4Question(
  obj: LearningObjective,
  domainName: string,
  skillAreaName: string,
  subskillName: string
): CurriculumQuestion | null {
  const id = obj.id;
  const text = obj.text;

  // 4.AT.1 Real-world add/subtract
  if (id.startsWith("4-at1-")) {
    const a = randomInt(100, 999);
    const b = randomInt(10, 99);
    const add = Math.random() > 0.5;
    const answer = add ? a + b : a - b;
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: add ? `Solve: ${a} + ${b} = ?` : `Solve: ${a} − ${b} = ?`,
      type: "fill-in",
      correctAnswer: answer,
    };
  }

  // 4.AT.2 Relationships between operations
  if (id.startsWith("4-at2-")) {
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: "What is the inverse of multiplication?",
      type: "multiple-choice",
      correctAnswer: "division",
      options: shuffle(["division", "addition", "subtraction", "multiplication"]),
    };
  }

  // 4.AT.3 Multiplicative comparison
  if (id.startsWith("4-at3-")) {
    const factor = randomInt(2, 5);
    const n = randomInt(5, 15);
    const product = factor * n;
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `${product} is ${factor} times as many as ___. What number?`,
      type: "fill-in",
      correctAnswer: n,
    };
  }

  // 4.AT.5 Fraction word problems
  if (id.startsWith("4-at5-")) {
    const d = randomInt(2, 8);
    const a = randomInt(1, d - 1);
    const b = randomInt(1, d - 1);
    const sum = a + b;
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `Add fractions with same denominator: ${a}/${d} + ${b}/${d} = ? (answer as fraction, e.g. 3/4)`,
      type: "fill-in",
      correctAnswer: sum > d ? `${Math.floor(sum / d)} ${sum % d}/${d}` : `${sum}/${d}`,
    };
  }

  // 4.AT.6 Patterns
  if (id.startsWith("4-at6-")) {
    const step = randomInt(2, 5);
    const start = randomInt(1, 10);
    const answer = start + step * 2;
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `Pattern: ${start}, ${start + step}, ___. What is the next number? (rule: +${step})`,
      type: "fill-in",
      correctAnswer: answer,
    };
  }

  // 4.NS.1 Place value to 1,000,000
  if (id.startsWith("4-ns1-")) {
    const n = randomInt(1000, 99999);
    const digits = n.toString().split("").map((d) => parseInt(d, 10));
    const len = digits.length;
    const parts = digits.map((d, i) => d * Math.pow(10, len - 1 - i)).filter((x) => x > 0);
    const expanded = parts.join(" + ");
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `Write ${n} in expanded form (e.g. 4000 + 300 + 2).`,
      type: "fill-in",
      correctAnswer: expanded,
    };
  }

  // 4.NS.2 Compare whole numbers
  if (id.startsWith("4-ns2-")) {
    const a = randomInt(1000, 99999);
    const b = randomInt(1000, 99999);
    const sym = a > b ? ">" : a < b ? "<" : "=";
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `Compare: ${a} ___ ${b}. Use >, <, or =.`,
      type: "multiple-choice",
      correctAnswer: sym,
      options: [">", "<", "="],
    };
  }

  // 4.NS.9 Rounding
  if (id.startsWith("4-ns9-")) {
    const n = randomInt(100, 9999);
    const place = ["nearest ten", "nearest hundred", "nearest thousand"][randomInt(0, 2)];
    let rounded: number;
    if (place === "nearest ten") rounded = Math.round(n / 10) * 10;
    else if (place === "nearest hundred") rounded = Math.round(n / 100) * 100;
    else rounded = Math.round(n / 1000) * 1000;
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `Round ${n} to the ${place}.`,
      type: "fill-in",
      correctAnswer: rounded,
    };
  }

  // 4.C.1 Multi-digit add/subtract
  if (id.startsWith("4-c1-")) {
    const a = randomInt(1000, 9999);
    const b = randomInt(100, 999);
    const add = Math.random() > 0.5;
    const answer = add ? a + b : a - b;
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: add ? `${a} + ${b} = ?` : `${a} − ${b} = ?`,
      type: "fill-in",
      correctAnswer: answer,
    };
  }

  // 4.C.2 Multi-digit multiplication
  if (id.startsWith("4-c2-")) {
    const a = randomInt(10, 99);
    const b = randomInt(2, 9);
    const answer = a * b;
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `${a} × ${b} = ?`,
      type: "fill-in",
      correctAnswer: answer,
    };
  }

  // 4.C.7 Properties of multiplication
  if (id.startsWith("4-c7-")) {
    const a = randomInt(3, 9);
    const b = randomInt(3, 9);
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `Is ${a} × ${b} the same as ${b} × ${a}? (Yes or No)`,
      type: "multiple-choice",
      correctAnswer: "Yes",
      options: ["Yes", "No"],
    };
  }

  // 4.C.3 Long division
  if (id.startsWith("4-c3-")) {
    const divisor = randomInt(2, 9);
    const quotient = randomInt(10, 99);
    const dividend = divisor * quotient;
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `${dividend} ÷ ${divisor} = ?`,
      type: "fill-in",
      correctAnswer: quotient,
    };
  }

  // 4.NS.3 Fractions and whole numbers
  if (id.startsWith("4-ns3-")) {
    const n = randomInt(2, 5);
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `Write the whole number ${n} as a fraction (e.g. 3/1).`,
      type: "fill-in",
      correctAnswer: `${n}/1`,
    };
  }

  // 4.NS.4 Equivalent fractions
  if (id.startsWith("4-ns4-")) {
    const num = randomInt(1, 3);
    const den = randomInt(2, 8);
    const mult = randomInt(2, 3);
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `A fraction equivalent to ${num}/${den} is ___ (e.g. ${num * mult}/${den * mult}).`,
      type: "fill-in",
      correctAnswer: `${num * mult}/${den * mult}`,
    };
  }

  // 4.NS.5 Comparing fractions
  if (id.startsWith("4-ns5-")) {
    const a1 = randomInt(1, 3);
    const a2 = randomInt(2, 4);
    const b1 = randomInt(1, 3);
    const b2 = randomInt(2, 4);
    const fracA = a1 / a2;
    const fracB = b1 / b2;
    const sym = fracA > fracB ? ">" : fracA < fracB ? "<" : "=";
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `Compare: ${a1}/${a2} ___ ${b1}/${b2}. Use >, <, or =.`,
      type: "multiple-choice",
      correctAnswer: sym,
      options: [">", "<", "="],
    };
  }

  // 4.NS.6 Decimals
  if (id.startsWith("4-ns6-")) {
    const tenths = randomInt(1, 9);
    const hundredths = randomInt(0, 99);
    const val = tenths * 10 + hundredths;
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `${val}/100 as a decimal is ___.`,
      type: "fill-in",
      correctAnswer: (val / 100).toFixed(2),
    };
  }

  // 4.NS.7 Compare decimals
  if (id.startsWith("4-ns7-")) {
    const a = (randomInt(10, 99) / 100).toFixed(2);
    const b = (randomInt(10, 99) / 100).toFixed(2);
    const sym = parseFloat(a) > parseFloat(b) ? ">" : parseFloat(a) < parseFloat(b) ? "<" : "=";
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `Compare: ${a} ___ ${b}.`,
      type: "multiple-choice",
      correctAnswer: sym,
      options: [">", "<", "="],
    };
  }

  // 4.NS.8 Factors and multiples
  if (id.startsWith("4-ns8-")) {
    const n = randomInt(4, 12);
    const factors: number[] = [];
    for (let i = 1; i <= n; i++) if (n % i === 0) factors.push(i);
    const f = factors[randomInt(1, factors.length - 1)];
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: `Is ${f} a factor of ${n}?`,
      type: "multiple-choice",
      correctAnswer: "Yes",
      options: ["Yes", "No"],
    };
  }

  // 4.C.5 Fraction add/subtract
  if (id.startsWith("4-c5-")) {
    const d = randomInt(4, 12);
    const a = randomInt(1, d - 1);
    const b = randomInt(1, d - 1);
    const add = Math.random() > 0.5;
    let num: number;
    let questionText: string;
    if (add) {
      num = a + b;
      questionText = `${a}/${d} + ${b}/${d} = ?`;
    } else {
      const [big, small] = a >= b ? [a, b] : [b, a];
      num = big - small;
      questionText = `${big}/${d} − ${small}/${d} = ?`;
    }
    let correctAnswer: string;
    if (num === 0) correctAnswer = "0";
    else if (num < d) correctAnswer = `${num}/${d}`;
    else if (num % d === 0) correctAnswer = String(num / d);
    else correctAnswer = `${Math.floor(num / d)} ${num % d}/${d}`;
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText,
      type: "fill-in",
      correctAnswer,
    };
  }

  // 4.M.* Measurement
  if (id.startsWith("4-m1-") || id.startsWith("4-m2-") || id.startsWith("4-m3-")) {
    if (id.startsWith("4-m2-") && text.includes("Express")) {
      return {
        objectiveId: obj.id,
        objectiveText: text,
        standardCode: obj.standardCode,
        domainName,
        skillAreaName,
        subskillName,
        questionText: "How many inches are in 1 foot?",
        type: "fill-in",
        correctAnswer: 12,
      };
    }
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: "How many centimeters are in 1 meter?",
      type: "fill-in",
      correctAnswer: 100,
    };
  }

  // 4.M.4 Area and perimeter
  if (id.startsWith("4-m4-")) {
    const l = randomInt(3, 10);
    const w = randomInt(2, 8);
    const area = l * w;
    const perimeter = 2 * (l + w);
    const askArea = Math.random() > 0.5;
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: askArea ? `A rectangle is ${l} by ${w}. What is the area?` : `A rectangle is ${l} by ${w}. What is the perimeter?`,
      type: "fill-in",
      correctAnswer: askArea ? area : perimeter,
    };
  }

  // 4.M.5, 4.M.6 Angles
  if (id.startsWith("4-m5-") || id.startsWith("4-m6-")) {
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: "How many degrees does a right angle have?",
      type: "fill-in",
      correctAnswer: 90,
    };
  }

  // 4.G.* Geometry
  if (id.startsWith("4-g1-")) {
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: "A parallelogram has how many pairs of parallel sides?",
      type: "fill-in",
      correctAnswer: 2,
    };
  }
  if (id.startsWith("4-g2-")) {
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: "A square has how many lines of symmetry?",
      type: "fill-in",
      correctAnswer: 4,
    };
  }
  if (id.startsWith("4-g3-") || id.startsWith("4-g4-")) {
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: "An angle that is less than 90° is called ___.",
      type: "multiple-choice",
      correctAnswer: "acute",
      options: shuffle(["acute", "obtuse", "right", "straight"]),
    };
  }
  if (id.startsWith("4-g5-")) {
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: "A triangle with one 90° angle is a ___ triangle.",
      type: "multiple-choice",
      correctAnswer: "right",
      options: shuffle(["right", "acute", "obtuse", "equilateral"]),
    };
  }

  // 4.DA.* Data
  if (id.startsWith("4-da1-")) {
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: "We can collect data using ___.",
      type: "multiple-choice",
      correctAnswer: "surveys and observations",
      options: shuffle(["surveys and observations", "only numbers", "only graphs", "nothing"]),
    };
  }
  if (id.startsWith("4-da2-") || id.startsWith("4-da3-")) {
    return {
      objectiveId: obj.id,
      objectiveText: text,
      standardCode: obj.standardCode,
      domainName,
      skillAreaName,
      subskillName,
      questionText: "A line plot shows data with ___.",
      type: "multiple-choice",
      correctAnswer: "marks above a number line",
      options: shuffle(["marks above a number line", "slices of a circle", "bars", "pictures only"]),
    };
  }

  // Fallback: every Grade 4 objective gets a question
  const short = text.length > 80 ? text.slice(0, 77) + "…" : text;
  return {
    objectiveId: obj.id,
    objectiveText: text,
    standardCode: obj.standardCode,
    domainName,
    skillAreaName,
    subskillName,
    questionText: `Is this a learning goal? "${short}"`,
    type: "multiple-choice",
    correctAnswer: "Yes",
    options: ["Yes", "No"],
  };
}

/** Generate one question for an objective. Grade is inferred from curriculum. */
export function generateQuestionForObjective(
  item: ObjectiveInScope,
  grade: "K" | "4"
): CurriculumQuestion | null {
  const { objective, domain, skillArea, subskill } = item;
  if (grade === "K") {
    return generateKQuestion(objective, domain.name, skillArea.name, subskill.name);
  }
  if (grade === "4") {
    return generateGrade4Question(objective, domain.name, skillArea.name, subskill.name);
  }
  return null;
}

/** Build a full quiz: all objectives in scope, one question per objective (no duplicates by domain+skill+subskill+objective). */
export function buildQuizQuestions(
  curriculum: GradeCurriculum,
  scope?: QuizScope,
  maxQuestions?: number
): CurriculumQuestion[] {
  const grade = curriculum.grade;
  if (grade !== "K" && grade !== "4") return [];
  const items = getObjectivesInScope(curriculum, scope);
  const questions: CurriculumQuestion[] = [];
  const seen = new Set<string>();
  for (const item of items) {
    const key = `${item.domain.id}-${item.skillArea.id}-${item.subskill.id}-${item.objective.id}`;
    if (seen.has(key)) continue;
    const q = generateQuestionForObjective(item, grade);
    if (q) {
      seen.add(key);
      questions.push(q);
    }
  }
  const shuffled = shuffle(questions);
  if (maxQuestions && maxQuestions > 0) {
    return shuffled.slice(0, maxQuestions);
  }
  return shuffled;
}
