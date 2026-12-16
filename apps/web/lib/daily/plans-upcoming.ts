import type { DayPlan, DayPlanBreakBlock, DayPlanExamBlock, DayPlanWorkBlock } from "./types";

interface Copy {
  material: string;
  extraMaterials?: string[];
  fromDad?: string;
  deeper?: string;
  introduction: {
    newToday: string;
    buildsOn: string;
    whyItMatters: string;
  };
  learn: {
    title: string;
    read: string;
    readDone: string;
    example: string;
    exampleDone: string;
    practice: string;
    practiceDone: string;
  };
  practice: {
    title: string;
    finish: string;
    finishDone: string;
    check: string;
    checkDone: string;
    correct: string;
    correctDone: string;
  };
  apply: {
    title: string;
    review: string;
    reviewDone: string;
    task: string;
    taskDone: string;
    explain: string;
    explainDone: string;
  };
}

/**
 * "1:00": the original day. "12:30-tv": school ends 12:30, then a TV-only hour.
 * "12:30": school ends 12:30 and the day is over.
 */
type Ending = "1:00" | "12:30-tv" | "12:30";

/** A morning that is only the bar mitzvah chant. School stays on the page and is not on the clock. */
function chantOnly(copy: Copy): DayPlan {
  return {
    startTime: "9:30",
    scheduledEndTime: "12:00",
    phoneUntil: "12:00",
    deviceRule:
      "Phone away. Computer only for thesilvers.app/bar-mitzvah. The morning ends at 12:00.",
    endRule:
      "This morning is bar mitzvah only, 9:30 to 12:00. The school lesson is on this page if you want it. You don't have to.",
    materials: [copy.material, ...(copy.extraMaterials ?? []), "Pencil"],
    fromDad: copy.fromDad,
    finishedEarly: {
      deeper: copy.deeper,
      life: ["You finished. That counts.", "Send Dad the take you like, if you haven't.", "Go outside if you want."],
    },
    introduction: copy.introduction,
    blocks: [
      {
        kind: "work",
        time: "9:30–10:45",
        title: "Bar mitzvah — start where you want",
        steps: [
          {
            minutes: 40,
            task: "Exodus 36:8, the first verse of the aliyah. Read the words, listen once, hum, then one recording on thesilvers.app/bar-mitzvah.",
            doneWhen: "One take of 36:8 is recorded, or you decided a different verse.",
          },
          {
            minutes: 35,
            task: "If 36:8 felt okay, sing 36:16, 36:10, and 36:18 once each. If it didn't, stay with 36:8.",
            doneWhen: "You sang the verses you picked.",
          },
        ],
      },
      { kind: "break", time: "10:45–10:55", title: "Break. Stretch. No phone." },
      {
        kind: "work",
        time: "10:55–12:00",
        title: "One take for Dad",
        steps: [
          {
            minutes: 40,
            task: "Pick the verse you want Dad to hear. Read it, listen once, and record one take you like.",
            doneWhen: "One take you are willing to send is recorded.",
          },
          {
            minutes: 25,
            task: "Press Send to Dad on that take. Then the morning is over, even if the clock is before 12:00.",
            doneWhen: "The take is sent, or you decided to keep it.",
          },
        ],
      },
    ],
  };
}

/** Half the morning is the bar mitzvah chant, in the same four blocks as the 20-minute plan, stretched. School is the other half. The day ends at 12:00. */
function halfMorning(
  copy: Copy,
  chant: { verse: string; job: string },
): DayPlan {
  return {
    startTime: "9:30",
    scheduledEndTime: "12:00",
    phoneUntil: "12:00",
    deviceRule:
      "Phone away. Computer only for thesilvers.app/bar-mitzvah until 10:45, then only for teacher.ninja. The morning ends at 12:00.",
    endRule:
      "The morning is 9:30 to 12:00. Half is bar mitzvah chanting, half is school. At 12:00 the day is over.",
    materials: [copy.material, ...(copy.extraMaterials ?? []), "Pencil"],
    fromDad: copy.fromDad,
    finishedEarly: {
      deeper: copy.deeper,
      life: [
        "You finished. That counts.",
        "Go outside for a few minutes if you want.",
        "Put today's sheet in the folder.",
        "Make yourself lunch.",
      ],
    },
    introduction: copy.introduction,
    blocks: [
      {
        kind: "work",
        time: "9:30–10:45",
        title: `Bar mitzvah — ${chant.verse}`,
        steps: [
          {
            minutes: 15,
            task: "Warm-up on thesilvers.app/bar-mitzvah: the words and tunes you already know. Same first block as every bar mitzvah day.",
            doneWhen: "The warm-up on the site is finished.",
          },
          {
            minutes: 20,
            task: `New: ${chant.job} Hum the tune on one word before you sing the verse.`,
            doneWhen: "You can hum today's tune without the recording.",
          },
          {
            minutes: 25,
            task: "Real text: listen once with the words in front of you, shadow the recording, then record one take. One take is enough.",
            doneWhen: "One recording is saved.",
          },
          {
            minutes: 15,
            task: "Sing it once more, a little slower. Write one word that felt easy today.",
            doneWhen: "One easy word is written down.",
          },
        ],
      },
      {
        kind: "break",
        time: "10:45–10:55",
        title: "Break. Stretch. No phone.",
      },
      {
        kind: "work",
        time: "10:55–11:40",
        title: copy.learn.title,
        steps: [
          { minutes: 10, task: copy.learn.read, doneWhen: copy.learn.readDone },
          {
            minutes: 10,
            task: copy.learn.example,
            doneWhen: copy.learn.exampleDone,
          },
          {
            minutes: 25,
            task: copy.practice.finish,
            doneWhen: copy.practice.finishDone,
          },
        ],
      },
      {
        kind: "exam",
        time: "11:40–12:00",
        title: "Short exam, A or B",
        expectedMinutes: 12,
        maxMinutes: 20,
        instruction:
          "Put the sheet away. Submit when you finish. Twelve o'clock is the end, not a target to sit until.",
      },
    ],
  };
}

/** Adam asked for a shorter day and Dad agreed: same plan, about 30% less, done at 11:15. */
function shorterMorning(plan: DayPlan): DayPlan {
  plan.scheduledEndTime = "11:15";
  plan.phoneUntil = "11:15";
  plan.deviceRule =
    "Phone away. Computer only for thesilvers.app/bar-mitzvah until 10:20, then only for teacher.ninja. The morning ends at 11:15.";
  plan.endRule = "Shorter day today, as you asked: 9:30 to 11:15. At 11:15 the day is over.";
  const [chant, rest, school, exam] = plan.blocks as [
    DayPlanWorkBlock,
    DayPlanBreakBlock,
    DayPlanWorkBlock,
    DayPlanExamBlock,
  ];
  chant.time = "9:30–10:20";
  chant.steps = chant.steps.slice(0, 3);
  chant.steps[0].minutes = 10;
  chant.steps[1].minutes = 15;
  chant.steps[2].minutes = 25;
  rest.time = "10:20–10:25";
  school.time = "10:25–10:55";
  school.steps[0].minutes = 5;
  school.steps[1].minutes = 5;
  school.steps[2].minutes = 20;
  exam.time = "10:55–11:15";
  exam.title = "Short exam, A or B (6 questions)";
  exam.expectedMinutes = 8;
  exam.maxMinutes = 15;
  exam.instruction = "Put the sheet away. Submit when you finish. Then the day is done.";
  return plan;
}

const TIMES = {
  "1:00": [
    "9:30–10:10",
    "10:10–10:30",
    "10:30–11:10",
    "11:10–11:30",
    "11:30–12:10",
    "12:10–12:30",
    "12:30–1:00",
  ],
  short: [
    "9:30–10:10",
    "10:10–10:20",
    "10:20–11:00",
    "11:00–11:10",
    "11:10–11:50",
    "11:50–12:00",
    "12:00–12:30",
  ],
};

function fullDay(copy: Copy, ending: Ending = "1:00"): DayPlan {
  const t = ending === "1:00" ? TIMES["1:00"] : TIMES.short;
  const plan = fullDayBlocks(copy, t);
  if (ending === "1:00") return plan;
  plan.scheduledEndTime = "12:30";
  if (ending === "12:30") {
    plan.phoneUntil = "12:30";
    plan.endRule = "School ends at 12:30. Then the day is over.";
    plan.deviceRule =
      "Phone away. Computer only for teacher.ninja and the lesson links on this page. School ends at 12:30, and then the day is over.";
    return plan;
  }
  plan.phoneUntil = "1:30";
  plan.endRule =
    "School ends at 12:30. From 12:30 to 1:30: TV only. No phone, no computer. Phone and computer at 1:30.";
  plan.deviceRule =
    "Phone away. Computer only for teacher.ninja and the lesson links on this page. School ends at 12:30. From 12:30 to 1:30: TV only. No phone, no computer.";
  plan.blocks.push({
    kind: "break",
    time: "12:30–1:30",
    title:
      "School is over. TV only: no phone, no computer. Phone and computer at 1:30.",
  });
  return plan;
}

function fullDayBlocks(copy: Copy, t: string[]): DayPlan {
  return {
    startTime: "9:30",
    scheduledEndTime: "1:00",
    phoneUntil: "1:30",
    deviceRule:
      "Phone away. Computer only for teacher.ninja and the lesson links on this page.",
    materials: [copy.material, ...(copy.extraMaterials ?? []), "Pencil"],
    fromDad: copy.fromDad,
    finishedEarly: {
      deeper: copy.deeper,
      life: [
        "Shower and get dressed for the afternoon.",
        "Go outside for 20 minutes: walk, bike, or shoot hoops.",
        "Tidy your desk and put today's sheets in the folder.",
        "Make yourself lunch and clean up after.",
        "Read a paper book you choose.",
      ],
    },
    introduction: copy.introduction,
    blocks: [
      {
        kind: "work",
        time: t[0],
        title: copy.learn.title,
        steps: [
          { minutes: 8, task: copy.learn.read, doneWhen: copy.learn.readDone },
          {
            minutes: 12,
            task: copy.learn.example,
            doneWhen: copy.learn.exampleDone,
          },
          {
            minutes: 15,
            task: copy.learn.practice,
            doneWhen: copy.learn.practiceDone,
          },
          {
            minutes: 5,
            task: "Check that work with the answer side.",
            doneWhen: "Every checked answer is marked right or circled.",
          },
        ],
      },
      { kind: "break", time: t[1], title: "Break. No phone." },
      {
        kind: "work",
        time: t[2],
        title: copy.practice.title,
        steps: [
          {
            minutes: 20,
            task: copy.practice.finish,
            doneWhen: copy.practice.finishDone,
          },
          {
            minutes: 10,
            task: copy.practice.check,
            doneWhen: copy.practice.checkDone,
          },
          {
            minutes: 10,
            task: copy.practice.correct,
            doneWhen: copy.practice.correctDone,
          },
        ],
      },
      { kind: "break", time: t[3], title: "Break. No phone." },
      {
        kind: "work",
        time: t[4],
        title: copy.apply.title,
        steps: [
          {
            minutes: 10,
            task: copy.apply.review,
            doneWhen: copy.apply.reviewDone,
          },
          { minutes: 20, task: copy.apply.task, doneWhen: copy.apply.taskDone },
          {
            minutes: 10,
            task: copy.apply.explain,
            doneWhen: copy.apply.explainDone,
          },
        ],
      },
      { kind: "break", time: t[5], title: "Break. No phone." },
      {
        kind: "exam",
        time: t[6],
        title: "Exam A or B",
        expectedMinutes: 15,
        maxMinutes: 30,
        instruction:
          "Put the sheet away and submit when finished. The window is not required sitting time.",
      },
    ],
  };
}

export const UPCOMING_PLANS: Record<string, DayPlan> = {
  "2026-10-16": fullDay({
    material: "Friday • Day 31 double-sided percentages sheet",
    introduction: {
      newToday:
        "Percent is a new way to describe a part as an amount out of 100.",
      buildsOn: "Fractions, division, and the 10-times pattern.",
      whyItMatters:
        "Discounts, tips, taxes, polls, and statistics all use percentages.",
    },
    learn: {
      title: "Build percent anchors",
      read: "Read the percentage explanation and 2 worked examples below.",
      readDone: "You can explain 50%, 25%, 10%, and 5% without looking.",
      example: "Copy the 25% and 15% examples, showing each step.",
      exampleDone: "2 complete examples are written.",
      practice: "Do questions 1–4 on the practice side.",
      practiceDone: "4 answers include their calculation.",
    },
    practice: {
      title: "Discounts and tips",
      finish: "Finish questions 5–10 with the answer side down.",
      finishDone: "All 10 practice questions have answers.",
      check: "Check every answer and circle each miss.",
      checkDone: "All 10 answers are checked.",
      correct: "Redo each miss without copying the answer.",
      correctDone: "Every circled answer has a corrected calculation.",
    },
    apply: {
      title: "Use percentages on prices",
      review: "Cover the sheet and write the 50%, 25%, 10%, and 5% shortcuts.",
      reviewDone: "All 4 shortcuts are written correctly.",
      task: "Create 4 price tags and calculate a different discount on each.",
      taskDone: "4 original prices, discounts, and final prices are written.",
      explain:
        "Write 2 sentences explaining discount amount versus final price.",
      explainDone: "Both quantities are distinguished clearly.",
    },
  }),
  "2026-10-19": fullDay({
    material: "Monday • Day 32 double-sided unit-rate sheet",
    introduction: {
      newToday: "A unit rate compares an amount to exactly 1 unit.",
      buildsOn:
        "Division and reading units such as miles, hours, dollars, and items.",
      whyItMatters: "Unit rates let you compare prices and speeds fairly.",
    },
    learn: {
      title: "Make the denominator 1",
      read: "Read the unit-rate explanation and both examples below.",
      readDone: "You can explain why the word per means divide.",
      example: "Copy the miles-per-hour and price-per-notebook examples.",
      exampleDone: "Both divisions and units are written.",
      practice: "Do questions 1–4 on the practice side.",
      practiceDone: "4 answers include a number and unit.",
    },
    practice: {
      title: "Compare equal amounts",
      finish: "Finish questions 5–10 with the answers face down.",
      finishDone: "All 10 unit rates are written.",
      check: "Check the arithmetic and units.",
      checkDone: "Every number and unit is checked.",
      correct: "Redo each miss and underline the word per.",
      correctDone: "Every missed rate is corrected.",
    },
    apply: {
      title: "Choose the better buy",
      review: "Write the rule total ÷ count = amount per 1.",
      reviewDone: "The rule and 2 example units are written.",
      task: "Use the 4 store pairs on the sheet to find each unit price and choose the cheaper one.",
      taskDone: "4 choices are supported by 8 unit prices.",
      explain: "Write why the lower total price is not always the better buy.",
      explainDone: "One complete explanation is written.",
    },
  }),
  "2026-10-20": fullDay({
    material: "Tuesday • Day 33 double-sided geometry sheet and ruler",
    extraMaterials: ["World • Tuesday maps and flags sheet"],
    introduction: {
      newToday:
        "Geometry uses different measurements for a boundary, a flat surface, and space inside a box.",
      buildsOn:
        "Multiplication, addition, and recognizing rectangles and triangles.",
      whyItMatters:
        "Building, maps, rooms, screens, fabric, and storage all require the right measurement.",
    },
    learn: {
      title: "Around, across, and inside",
      read: "Read the perimeter, area, triangle, and volume examples below.",
      readDone: "You can match cm, cm², and cm³ to the right measurement.",
      example: "Copy one perimeter, one area, and one volume formula.",
      exampleDone: "3 labeled formulas are written.",
      practice: "Do geometry questions 1–4 on the practice side.",
      practiceDone: "4 answers include units.",
    },
    practice: {
      title: "Choose the formula",
      finish: "Finish geometry questions 5–10.",
      finishDone: "All 10 answers have work and units.",
      check: "Check the answer side, including units.",
      checkDone: "All 10 are marked right or circled.",
      correct: "Redo each miss and write which formula it uses.",
      correctDone: "Every miss has a corrected formula and answer.",
    },
    apply: {
      title: "World: maps, flags, and power",
      review:
        "Read the World block below and locate Japan, Brazil, Canada, and South Africa on the printed map.",
      reviewDone: "All 4 countries and continents are labeled.",
      task: "Complete Tuesday's flags, hemispheres, and map-projection questions on the World sheet.",
      taskDone: "Every Tuesday World question has an answer.",
      explain:
        "Write who can gain or lose when a map or border is treated as neutral.",
      explainDone: "One complete sentence mentions people and power.",
    },
  }),
  "2026-10-21": fullDay({
    material: "Wednesday • Day 34 perimeter-and-area restart sheet and ruler",
    extraMaterials: ["World • Wednesday biomes and climate sheet"],
    introduction: {
      newToday:
        "Perimeter and area, slowly and from the beginning. Start with the “Around vs. inside” animation just below this schedule.",
      buildsOn:
        "Addition, multiplication, and recognizing the four sides of a rectangle.",
      whyItMatters:
        "Rooms, screens, fences, floors, maps, and building plans require the correct measurement.",
    },
    learn: {
      title: "See around versus inside",
      read: "Play all 3 steps of the “Around vs. inside” animation below, then read the short explanation under it.",
      readDone: "You can say perimeter means around and area means inside.",
      example:
        "Trace a 4-by-3 rectangle, then draw and count its 12 inside squares.",
      exampleDone: "The drawing shows perimeter 14 cm and area 12 cm².",
      practice:
        "Do only the 4 problems marked GUIDED on the sheet (1, 2, 7, 8).",
      practiceDone:
        "Each answer names perimeter or area and includes the correct unit.",
    },
    practice: {
      title: "Practice one idea at a time",
      finish:
        "Finish the perimeter section first; then finish the separate area section.",
      finishDone: "All 12 problems show work and use cm or cm² correctly.",
      check: "Check one section at a time with the answer side.",
      checkDone: "Every answer is marked right or circled without copying.",
      correct: "Redo each miss by drawing the edge or the inside squares.",
      correctDone: "Every miss has a corrected drawing, calculation, and unit.",
    },
    apply: {
      title: "World: biomes and climate justice",
      review:
        "Read the World block and underline one defining feature of tundra, desert, rainforest, and grassland.",
      reviewDone: "All 4 biomes have one correct feature.",
      task: "Complete Wednesday's biome and climate-justice questions on the World sheet.",
      taskDone: "Every Wednesday World question has an answer.",
      explain:
        "Write why climate harm and responsibility are not distributed equally.",
      explainDone:
        "One complete sentence connects emissions, power, and exposure.",
    },
  }),
  "2026-10-22": fullDay({
    deeper:
      "Read “Extra — if you finished early” at the bottom of the lesson: why the unit is g/cm³, and why ice floats.",
    material: "Thursday • Day 35 double-sided density sheet",
    extraMaterials: ["World • Thursday flags, borders, and migration sheet"],
    fromDad:
      "Today there are no questions or negotiations: not about the schedule, not about the end time, not about the work. Everything is written on this page. Read it and do exactly what it says, in order. School ends at 1:00, after the exam. The phone stays away until 1:30. If something is truly broken (the page won't load, or a question makes no sense), write it in the exam's note box. Do not message me about it.",
    introduction: {
      newToday:
        "Density measures the amount of mass packed into each unit of volume.",
      buildsOn:
        "Wednesday's area, multiplication, division, and reading measurement units.",
      whyItMatters:
        "Density helps explain why materials feel heavy and why some objects float.",
    },
    learn: {
      title: "Learn one density rule",
      read: "Read the density explanation and the worked mass-divided-by-volume example below.",
      readDone: "You can explain density as mass in each cm³.",
      example: "Copy and label the 24 g ÷ 6 cm³ example.",
      exampleDone:
        "The calculation ends with 4 g/cm³ and a written interpretation.",
      practice: "Do density questions 1–4 on the practice side.",
      practiceDone: "4 answers show division and include g/cm³.",
    },
    practice: {
      title: "Density first, then mass",
      finish:
        "Finish the remaining density problems, then use mass = density × volume.",
      finishDone: "All 12 answers show the operation and unit.",
      check:
        "Check whether each problem asks for density or mass before checking the arithmetic.",
      checkDone: "Every operation and unit is checked.",
      correct: "Redo each miss from the named rule at the top of its section.",
      correctDone:
        "Each missed problem has a corrected rule, calculation, and unit.",
    },
    apply: {
      title: "World: flags, borders, and migration",
      review:
        "Read the World block and identify the 4 flags on Thursday's World sheet.",
      reviewDone: "Ukraine, Israel, Palestine, and South Africa are labeled.",
      task: "Complete Thursday's state, nation, refugee, and border questions.",
      taskDone: "Every Thursday World question has an answer.",
      explain:
        "Write why studying migration requires listening to people, not only governments.",
      explainDone: "One complete sentence mentions lived experience.",
    },
  }),
  "2026-10-26": fullDay({
    material: "Monday • Day 36 double-sided units sheet",
    extraMaterials: ["World • Monday current-crises sheet"],
    deeper:
      "Read “Extra — only if you finished early” at the bottom of the lesson: converting units, why m² is 10,000 cm², and the NASA units mistake.",
    introduction: {
      newToday:
        "Units decide the math: when to multiply, when to divide, and when to flip. Start with the “Let the units decide” animation just below this schedule.",
      buildsOn:
        "Area in cm², density in g/cm³, and multiplying and dividing whole numbers.",
      whyItMatters:
        "Speed, prices, recipes, medicine doses, and science all depend on choosing the right operation.",
    },
    learn: {
      title: "See what units do",
      read: "Play all 3 steps of the “Let the units decide” animation, then read sections 1–4 below it.",
      readDone:
        "You can say: per means divide; multiply to use a per; divide by the rate to get the bottom unit.",
      example:
        "On the sheet, draw the 4 × 3 × 2 box as 2 layers of 12 cubes and write its volume.",
      exampleDone: "The drawing shows 24 cm³ with the units.",
      practice:
        "Do only the 4 problems marked GUIDED on the sheet (1, 3, 6, 9).",
      practiceDone:
        "Each answer has its unit, and you wrote which units cancelled.",
    },
    practice: {
      title: "Let the units choose",
      finish:
        "Finish the other 8 problems. For each one, write the unit you want BEFORE you calculate.",
      finishDone:
        "All 12 problems show the wanted unit, the operation, and the answer.",
      check: "Check with the answer side.",
      checkDone: "Every answer is marked right or circled without copying.",
      correct:
        "Redo each miss by writing the units out and crossing off the ones that cancel.",
      correctDone: "Every miss has crossed-off units and a corrected answer.",
    },
    apply: {
      title: "World: current crises",
      review:
        "Read the World block and find Ukraine, Sudan, Gaza, and Myanmar on a map.",
      reviewDone: "You can name the region of all 4 places without looking.",
      task: "Complete Monday's current-crises questions, separating place, cause, and civilian impact.",
      taskDone: "Every World question has an answer.",
      explain:
        "Write one way colonial rule shaped one of these conflicts today.",
      explainDone: "One complete sentence names a place and a colonial cause.",
    },
  }),
  "2026-10-28": fullDay({
    material: "Wednesday • Day 37 double-sided integers sheet",
    extraMaterials: ["World • Wednesday water sheet"],
    deeper:
      "Read “Extra” at the bottom of the lesson: why 5 − (−3) = 8, the coldest temperature on Earth, and negative money.",
    introduction: {
      newToday:
        "Integers: numbers below zero. Start with the “Through zero” animation just below this schedule.",
      buildsOn:
        "Monday's units, temperature, and moving left or right on a line.",
      whyItMatters:
        "Temperatures, debts, elevations below sea level, and score changes all cross zero.",
    },
    learn: {
      title: "See the number line",
      read: "Play all 3 steps of the “Through zero” animation, then read the lesson below it.",
      readDone:
        "You can explain: right is bigger, left is smaller, and adding a negative moves left.",
      example:
        "Draw a number line from −15 to 15 and copy the 2 worked hops from the lesson.",
      exampleDone: "Both starts, directions, and landing numbers are shown.",
      practice:
        "Do only the 4 problems marked GUIDED on the sheet (1, 2, 10, 11).",
      practiceDone: "Each GUIDED answer is drawn as hops on your number line.",
    },
    practice: {
      title: "Keep the minus sign",
      finish:
        "Finish the other 8 problems. Draw the hops for any you are not sure about.",
      finishDone: "All 12 answers are written with their signs.",
      check: "Check with the answer side.",
      checkDone: "Every answer is marked right or circled without copying.",
      correct:
        "Redo each miss by drawing its start, direction, and landing point.",
      correctDone: "Every miss has a corrected answer with work.",
    },
    apply: {
      title: "World: water",
      review:
        "Read the World block and find the Nile, the Amazon, the Mekong, and the Aral Sea on a map.",
      reviewDone: "You can name the region of each without looking.",
      task: "Complete the printed World War I sheet (it says Wednesday at the top).",
      taskDone: "Every World question has an answer.",
      explain:
        "Write one sentence on why being upstream gives a country power.",
      explainDone: "One complete sentence names a river and two countries.",
    },
  }),
  "2026-10-29": fullDay({
    material: "Thursday • Day 38 double-sided map-scale sheet and ruler",
    extraMaterials: ["World • Thursday maps sheet"],
    deeper:
      "Read “Extra” at the bottom of the lesson: scale as a ratio, measuring a real map, and model cars.",
    introduction: {
      newToday:
        "Map scale: one number that shrinks the world. Start with the “Map scale” animation just below this schedule.",
      buildsOn:
        "Monday's rule: multiply to use a rate, divide by the rate to get the bottom unit.",
      whyItMatters: "Maps, blueprints, models, and GPS all depend on scale.",
    },
    learn: {
      title: "See the scale",
      read: "Play all 3 steps of the “Map scale” animation, then read the lesson below it.",
      readDone:
        "You can say: map to real, multiply; real to map, divide by the scale.",
      example:
        "With your ruler, draw a 6 cm line and label each cm “10 km.” Write the real distance.",
      exampleDone: "The line shows 60 km.",
      practice:
        "Do only the 4 problems marked GUIDED on the sheet (1, 5, 9, 10).",
      practiceDone: "Each GUIDED answer has its unit.",
    },
    practice: {
      title: "Multiply or divide?",
      finish:
        "Finish the other 8 problems. Write the unit you want before you calculate.",
      finishDone: "All 12 problems show the wanted unit and the answer.",
      check: "Check with the answer side.",
      checkDone: "Every answer is marked right or circled without copying.",
      correct:
        "Redo each miss by writing the units and crossing off the ones that cancel.",
      correctDone: "Every miss has a corrected answer with work.",
    },
    apply: {
      title: "World: how maps distort",
      review:
        "Read the World block. On any world map, find Greenland and Africa and compare how big they look.",
      reviewDone: "You can explain why Greenland looks too big.",
      task: "Complete Monday's World sheet.",
      taskDone: "Every World question has an answer.",
      explain: "Write one sentence on why a map is never neutral.",
      explainDone: "One complete sentence mentions a choice a mapmaker made.",
    },
  }),
  "2026-10-30": fullDay({
    material: "Friday • Day 39 double-sided mean-and-median sheet",
    extraMaterials: ["World • Friday cities sheet"],
    deeper:
      "Read “Extra” at the bottom of the lesson: medians with an even count, the mode, and a running experiment.",
    introduction: {
      newToday:
        "Mean and median: two kinds of average. Start with the “Two kinds of average” animation just below this schedule.",
      buildsOn: "Adding, dividing, and putting numbers in order.",
      whyItMatters:
        "News about pay, prices, grades, and sports all use averages, and choosing the wrong one can mislead.",
    },
    learn: {
      title: "See both averages",
      read: "Play all 3 steps of the animation, including the CEO button, then read the lesson below it.",
      readDone:
        "You can say: mean = add then divide; median = put in order, take the middle.",
      example:
        "Find the mean and median of your own 5 numbers (any 5 between 1 and 20).",
      exampleDone: "Both answers are shown with work.",
      practice:
        "Do only the 4 problems marked GUIDED on the sheet (1, 2, 7, 8).",
      practiceDone: "Each GUIDED answer shows the sum or the ordered list.",
    },
    practice: {
      title: "One rule at a time",
      finish: "Finish the mean section first, then the median section.",
      finishDone: "All 12 problems show the sum or the ordered list.",
      check: "Check with the answer side.",
      checkDone: "Every answer is marked right or circled without copying.",
      correct:
        "Redo each miss: for a mean, re-add; for a median, rewrite the list in order.",
      correctDone: "Every miss has a corrected answer with work.",
    },
    apply: {
      title: "World: cities and fair work",
      review:
        "Read the World block and find India, China, Nigeria, and the Democratic Republic of the Congo on a map.",
      reviewDone: "You can name one big city in each.",
      task: "Complete Monday's World sheet.",
      taskDone: "Every World question has an answer.",
      explain:
        "Write one sentence on something unions won that you benefit from.",
      explainDone: "One complete sentence names the win.",
    },
  }),
  "2026-11-02": fullDay({
    material: "Monday • Day 40 double-sided coordinates sheet",
    extraMaterials: ["World • Monday latitude-and-longitude sheet"],
    deeper:
      "Read “Extra” at the bottom of the lesson: a connect-the-dots picture, coordinate Battleship, and your home's latitude.",
    introduction: {
      newToday:
        "Coordinates: two numbers that find any point. Start with the “Find any point” animation just below this schedule.",
      buildsOn:
        "Wednesday's number line, now used twice: once across and once up.",
      whyItMatters: "Maps, video games, GPS, and graphs all use coordinates.",
    },
    learn: {
      title: "Walk to a point",
      read: "Play all 3 steps of the “Find any point” animation, then read the lesson below it.",
      readDone: "You can say: x first (across), y second (up or down).",
      example:
        "On the sheet's grid, plot (3, 2), (−4, −3), (−2, 5), and (5, −1) and label each.",
      exampleDone: "All 4 points are in the right quadrant.",
      practice:
        "Do only the 4 problems marked GUIDED on the sheet (1, 5, 9, 10).",
      practiceDone: "Each GUIDED answer is checked on the grid.",
    },
    practice: {
      title: "Signs tell the story",
      finish:
        "Finish the other 8 problems, using the grid whenever you are unsure.",
      finishDone: "All 12 answers are written with their signs.",
      check: "Check with the answer side.",
      checkDone: "Every answer is marked right or circled without copying.",
      correct: "Redo each miss by plotting the point and counting.",
      correctDone: "Every miss has a corrected answer with work.",
    },
    apply: {
      title: "World: latitude, longitude, time",
      review:
        "Read the World block and find the equator, the Prime Meridian, and the International Date Line on a map or globe.",
      reviewDone: "You can point to all 3 lines.",
      task: "Complete Monday's World sheet.",
      taskDone: "Every World question has an answer.",
      explain: "Write one sentence on why Greenwich became 0°.",
      explainDone: "One complete sentence mentions power or empire.",
    },
  }),
  "2026-11-04": fullDay(
    {
      material: "Wednesday • Day 41 double-sided ratios sheet",
      extraMaterials: ["World • Wednesday elections sheet"],
      deeper:
        "Read “Extra” at the bottom of the lesson: a best-buy hunt in the kitchen and scaling your own recipe.",
      introduction: {
        newToday:
          "Ratios and unit rates: comparing two amounts, and finding the amount for one.",
        buildsOn:
          "Multiplying and dividing, and the “per” in Monday's units lesson.",
        whyItMatters:
          "Recipes, prices, maps, and splitting money fairly all use ratios.",
      },
      learn: {
        title: "Ratios, step by step",
        read: "Read the lesson below: ratios, equivalent ratios, unit rates, and sharing.",
        readDone:
          "You can say: cost of 1 = total ÷ how many; to share, add the parts first.",
        example:
          "Copy the 3 worked examples (flour and water, notebooks, $40 in 3 : 5), showing each step.",
        exampleDone: "3 complete examples are written.",
        practice:
          "Do only the 4 problems marked GUIDED on the sheet (1, 5, 9, 10).",
        practiceDone: "Each GUIDED answer shows the division first.",
      },
      practice: {
        title: "One rule at a time",
        finish:
          "Finish the other 8 problems: unit rates, then recipes, then sharing.",
        finishDone: "All 12 answers are written with their work.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked right or circled without copying.",
        correct:
          "Redo each miss. For sharing, check that the two shares add up to the total.",
        correctDone: "Every miss has a corrected answer with work.",
      },
      apply: {
        title: "World: elections and the right to vote",
        review:
          "Read the World block. Find a swing state, Wyoming, and California on a US map.",
        reviewDone: "You can say why Wyoming matters more in the Senate.",
        task: "Complete the printed World War I sheet (it says Wednesday at the top).",
        taskDone: "Every World question has an answer.",
        explain:
          "Write one sentence on a rule that makes voting easier or harder, and for whom.",
        explainDone: "One complete sentence names the rule and who it affects.",
      },
    },
    "12:30-tv",
  ),
  "2026-11-05": fullDay(
    {
      material: "Thursday • Day 42 double-sided percent-change sheet",
      extraMaterials: ["World • Thursday climate sheet"],
      deeper:
        "Read “Extra” at the bottom of the lesson: up 10% then down 10%, and a store-sign hunt.",
      introduction: {
        newToday:
          "Percent increase and decrease: find the change, then add it or take it away.",
        buildsOn: "Day 31's percent anchors: 10%, 25%, and 50%.",
        whyItMatters:
          "Sales, raises, price rises, and news about the economy are all percent changes.",
      },
      learn: {
        title: "Change, then add or subtract",
        read: "Read the lesson below: going up, going down, and finding the percent.",
        readDone:
          "You can say: find the change first; for “what percent,” divide by the old price.",
        example:
          "Copy the 3 worked examples (bike, jacket, $40 to $50), showing each step.",
        exampleDone: "3 complete examples are written.",
        practice:
          "Do only the 4 problems marked GUIDED on the sheet (1, 5, 9, 10).",
        practiceDone: "Each GUIDED answer shows the change first.",
      },
      practice: {
        title: "One rule at a time",
        finish:
          "Finish the other 8 problems: increases, then sales, then percents.",
        finishDone: "All 12 answers are written with their work.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked right or circled without copying.",
        correct:
          "Redo each miss. For “what percent,” check that you divided by the old price.",
        correctDone: "Every miss has a corrected answer with work.",
      },
      apply: {
        title: "World: climate change and who pays",
        review:
          "Read the World block. Find Tuvalu, Pakistan, China, and the United States on a map.",
        reviewDone: "You can say who emits most each year, and who in total.",
        task: "Complete Monday's World sheet.",
        taskDone: "Every World question has an answer.",
        explain:
          "Write one sentence on why climate change is called a justice issue.",
        explainDone:
          "One complete sentence names who causes it and who is hurt.",
      },
    },
    "12:30-tv",
  ),
  "2026-11-06": fullDay(
    {
      material: "Friday • Day 43 double-sided probability sheet",
      extraMaterials: ["World • Friday Native nations sheet", "A coin"],
      deeper:
        "Read “Extra” at the bottom of the lesson: a coin-flip test and a spinner you design.",
      introduction: {
        newToday:
          "Probability: how likely something is, and how many times to expect it.",
        buildsOn: "Fractions, percents out of 100, and division.",
        whyItMatters:
          "Weather forecasts, games, sports, and medicine all talk in chances.",
      },
      learn: {
        title: "Count all, then compare",
        read: "Read the lesson below: chance as “out of,” what to expect, and spinners.",
        readDone:
          "You can say: chance = wins ÷ total; expected = tries ÷ sides.",
        example:
          "Flip a coin 20 times and tally heads. Then copy the 3 worked examples.",
        exampleDone: "A tally and 3 complete examples are written.",
        practice:
          "Do only the 4 problems marked GUIDED on the sheet (1, 5, 9, 10).",
        practiceDone: "Each GUIDED answer shows the division first.",
      },
      practice: {
        title: "One rule at a time",
        finish: "Finish the other 8 problems: bags, then dice, then spinners.",
        finishDone: "All 12 answers are written with their work.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked right or circled without copying.",
        correct:
          "Redo each miss. For a bag, check you divided by the total, not by blue.",
        correctDone: "Every miss has a corrected answer with work.",
      },
      apply: {
        title: "World: Native nations today",
        review:
          "Read the World block. Find the Navajo Nation, Standing Rock, and Oklahoma on a US map.",
        reviewDone: "You can say what sovereign means.",
        task: "Complete Monday's World sheet.",
        taskDone: "Every World question has an answer.",
        explain:
          "Write one sentence on why a broken treaty still matters today.",
        explainDone: "One complete sentence mentions McGirt or Standing Rock.",
      },
    },
    "12:30",
  ),
  "2026-11-09": fullDay(
    {
      material: "Monday • Day 44 double-sided volume sheet",
      extraMaterials: ["World • Monday Berlin Wall sheet", "A ruler"],
      deeper:
        "Read “Extra” at the bottom of the lesson: measure a real box and turn its volume into liters.",
      introduction: {
        newToday: "Volume: how much space is inside a box.",
        buildsOn: "Day 34's area: length × width.",
        whyItMatters:
          "Packing, shipping, fish tanks, recipes, and fuel tanks all use volume.",
      },
      learn: {
        title: "Layers of cubes",
        read: "Read the lesson below: base, layers, cubes, and a missing side.",
        readDone:
          "You can say: volume = length × width × height; missing height = volume ÷ base.",
        example:
          "Copy the 3 worked examples (4 × 3 × 2 box, 5 cm cube, 60 cm³ box), showing each step.",
        exampleDone: "3 complete examples are written.",
        practice:
          "Do only the 4 problems marked GUIDED on the sheet (1, 5, 9, 10).",
        practiceDone: "Each GUIDED answer shows the base first.",
      },
      practice: {
        title: "One rule at a time",
        finish:
          "Finish the other 8 problems: boxes, then missing heights, then cubes.",
        finishDone: "All 12 answers are written with cm³ or cm.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked right or circled without copying.",
        correct:
          "Redo each miss. For a missing height, multiply back to check you get the volume.",
        correctDone: "Every miss has a corrected answer with work.",
      },
      apply: {
        title: "World: the Berlin Wall",
        review:
          "Read the World block. Find Berlin, Germany, Poland, and Russia on a map of Europe.",
        reviewDone: "You can say who built the Wall and why.",
        task: "Complete Monday's World sheet.",
        taskDone: "Every World question has an answer.",
        explain:
          "Write one sentence on how ordinary people brought the Wall down.",
        explainDone: "One complete sentence mentions the protests.",
      },
    },
    "12:30-tv",
  ),
  "2026-11-10": fullDay(
    {
      material: "Tuesday • Day 45 double-sided equations sheet",
      extraMaterials: ["World • Tuesday fair-wages sheet"],
      deeper:
        "Read “Extra” at the bottom of the lesson: a two-step equation and equations for your age.",
      introduction: {
        newToday: "One-step equations: undo what was done to x.",
        buildsOn:
          "Adding, subtracting, multiplying, dividing, and Day 37's negative numbers.",
        whyItMatters:
          "Every formula, budget, and science problem is an equation you solve.",
      },
      learn: {
        title: "Undo it",
        read: "Read the lesson below: what x means, the undo table, and 4 examples.",
        readDone: "You can say the opposite of +, −, ×, and ÷.",
        example:
          "Copy the 4 examples and the ticket problem, then check each by putting x back in.",
        exampleDone: "5 complete examples, each checked.",
        practice:
          "Do only the 4 problems marked GUIDED on the sheet (1, 5, 9, 10).",
        practiceDone: "Each GUIDED answer shows its first step.",
      },
      practice: {
        title: "One rule at a time",
        finish:
          "Finish the other 8 problems: + and −, then × and ÷, then tickets.",
        finishDone: "All 12 answers are written with their work.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked right or circled without copying.",
        correct:
          "Redo each miss, then put your x back into the equation to check it.",
        correctDone: "Every miss has a corrected answer with work.",
      },
      apply: {
        title: "World: fair wages",
        review:
          "Read the World block. Find Bangladesh and Washington state on a map.",
        reviewDone: "You can say what a union is.",
        task: "Complete Tuesday's World sheet.",
        taskDone: "Every World question has an answer.",
        explain:
          "Write one sentence on whether $7.25 an hour is fair, and why.",
        explainDone: "One complete sentence gives a reason.",
      },
    },
    "12:30-tv",
  ),
  "2026-11-12": fullDay(
    {
      material:
        "Day 46 order-of-operations sheet, already printed (labeled Day 46)",
      fromDad:
        "Wednesday was a day off for Veterans Day, so today is Day 46. Take yesterday's PRINTED SHEETS out of the printer and use them: the Day 46 order-of-operations sheet, the World War I sheet (it says Wednesday at the top), and the paintings extra. Nothing new prints today.",
      extraMaterials: [
        "World • World War I sheet, already printed (labeled Wednesday)",
        "Extra • 16 famous paintings sheet, already printed",
      ],
      deeper:
        "Read “Extra” at the bottom of the lesson: the make-24 puzzle and a calculator test.",
      introduction: {
        newToday: "Order of operations: brackets, then × and ÷, then + and −.",
        buildsOn: "Multiplication facts and yesterday's equations.",
        whyItMatters:
          "Calculators, spreadsheets, and code all follow this order.",
      },
      learn: {
        title: "Same answer for everyone",
        read: "Read the lesson below: why there's an order, the 3 steps, and examples.",
        readDone: "You can say why 5 + 2 × 3 is 11, not 21.",
        example: "Copy the 3 examples, underlining the × and ÷ parts first.",
        exampleDone: "3 complete examples are written.",
        practice:
          "Do only the 4 problems marked GUIDED on the sheet (1, 5, 9, 10).",
        practiceDone: "Each GUIDED answer shows its first step.",
      },
      practice: {
        title: "One rule at a time",
        finish:
          "Finish the other 8 problems: plain, then brackets, then mixed.",
        finishDone: "All 12 answers are written with their work.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked right or circled without copying.",
        correct:
          "Redo each miss: underline × and ÷, work them out, then + and −.",
        correctDone: "Every miss has a corrected answer with work.",
      },
      apply: {
        title: "World: Veterans Day and World War I",
        review:
          "Read the World block. Find Sarajevo, Belgium, and France on a map of Europe.",
        reviewDone: "You can say why Veterans Day is November 11.",
        task: "Complete the printed World War I sheet (it says Wednesday at the top).",
        taskDone: "Every World question has an answer.",
        explain:
          "Write one sentence on why soldiers from India fought in World War I.",
        explainDone: "One complete sentence mentions empire.",
      },
    },
    "12:30-tv",
  ),
  "2026-11-16": fullDay(
    {
      material: "Monday • Day 47 double-sided speed sheet",
      extraMaterials: ["World • Monday refugees sheet"],
      deeper:
        "Read “Extra” at the bottom of the lesson: your walking speed and a New York to London flight.",
      introduction: {
        newToday: "Speed, distance, and time: one triangle, three rules.",
        buildsOn: "Day 36's units lesson: km per hour is a rate.",
        whyItMatters:
          "Trips, flights, running, and arrival times all use this.",
      },
      learn: {
        title: "Cover the one you want",
        read: "Read the lesson below and draw the D-S-T triangle.",
        readDone: "You can say all 3 rules from your triangle.",
        example:
          "Copy the 3 examples (bus, train, car), writing which rule you used.",
        exampleDone: "3 complete examples are written.",
        practice:
          "Do only the 4 problems marked GUIDED on the sheet (1, 5, 9, 10).",
        practiceDone: "Each GUIDED answer shows its first step.",
      },
      practice: {
        title: "One rule at a time",
        finish: "Finish the other 8 problems: distance, then speed, then time.",
        finishDone: "All 12 answers are written with their work.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked right or circled without copying.",
        correct: "Redo each miss using the triangle, and check the units.",
        correctDone: "Every miss has a corrected answer with work.",
      },
      apply: {
        title: "World: refugees, why people flee",
        review:
          "Read the World block. Find Syria, Turkey, Ukraine, and Sudan on a map.",
        reviewDone: "You can say what makes someone a refugee.",
        task: "Complete Monday's World sheet.",
        taskDone: "Every World question has an answer.",
        explain:
          "Write one sentence on why most refugees live in countries next door.",
        explainDone: "One complete sentence gives a reason.",
      },
    },
    "12:30-tv",
  ),
  "2026-11-17": fullDay(
    {
      material: "Tuesday • Day 48 double-sided review sheet",
      extraMaterials: ["World • Tuesday review sheet"],
      deeper:
        "Read “Extra” at the bottom of the lesson: a box equation and an average-speed problem.",
      introduction: {
        newToday: "Nothing new: one lap through the week's 4 rules.",
        buildsOn: "The last 4 lessons, Days 44 to 47.",
        whyItMatters: "Mixing rules is how real problems look.",
      },
      learn: {
        title: "Four rules, one table",
        read: "Read the review table and the usual mistakes below.",
        readDone: "You can say all 4 rules without looking.",
        example:
          "Write one example of your own for each rule, with its answer.",
        exampleDone: "4 complete examples are written.",
        practice:
          "Do only the 4 problems marked GUIDED on the sheet (1, 4, 7, 10).",
        practiceDone: "Each GUIDED answer shows its first step.",
      },
      practice: {
        title: "One rule at a time",
        finish: "Finish the other 8 problems in order.",
        finishDone: "All 12 answers are written with their work.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked right or circled without copying.",
        correct: "Redo each miss and name which day's rule it used.",
        correctDone: "Every miss has a corrected answer with work.",
      },
      apply: {
        title: "World: the week in review",
        review: "Skim the World blocks from Days 44 to 47 on their pages.",
        reviewDone: "You can say one sentence about each day.",
        task: "Complete Tuesday's World sheet.",
        taskDone: "Every World question has an answer.",
        explain:
          "Write one sentence on which World topic surprised you most, and why.",
        explainDone: "One complete sentence gives a reason.",
      },
    },
    "12:30-tv",
  ),
  "2026-11-18": fullDay(
    {
      material: "Wednesday • Day 49 double-sided triangle sheet",
      extraMaterials: ["World • Wednesday apartheid sheet"],
      deeper:
        "Read “Extra” at the bottom of the lesson: measure a triangle you draw yourself.",
      introduction: {
        newToday: "Area of a triangle: base × height ÷ 2.",
        buildsOn: "Day 34's area of a rectangle: a triangle is half of one.",
        whyItMatters:
          "Roofs, sails, ramps, and garden beds are all triangles.",
      },
      learn: {
        title: "Half a rectangle",
        read: "Read the lesson below and draw a rectangle cut corner to corner.",
        readDone: "You can say why a triangle is half a rectangle.",
        example:
          "Copy the 3 examples (area, rectangle, missing height), writing each step.",
        exampleDone: "3 complete examples are written.",
        practice:
          "Do only the 4 problems marked GUIDED on the sheet (1, 5, 9, 10).",
        practiceDone: "Each GUIDED answer shows its first step.",
      },
      practice: {
        title: "One step at a time",
        finish: "Finish the other 8 problems: area, then rectangles, then missing heights.",
        finishDone: "All 12 answers are written with their work.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked right or circled without copying.",
        correct: "Redo each miss, and check you used the height, not the slanted side.",
        correctDone: "Every miss has a corrected answer with work.",
      },
      apply: {
        title: "World: apartheid and Nelson Mandela",
        review:
          "Read the World block. Find South Africa, Cape Town, and Johannesburg on a map.",
        reviewDone: "You can say what apartheid was.",
        task: "Complete Wednesday's World sheet.",
        taskDone: "Every World question has an answer.",
        explain:
          "Write one sentence on why boycotts helped end apartheid.",
        explainDone: "One complete sentence gives a reason.",
      },
    },
    "12:30-tv",
  ),
  "2026-11-19": fullDay(
    {
      material: "Thursday • Day 50 double-sided circle sheet",
      extraMaterials: ["World • Thursday Gettysburg sheet"],
      deeper:
        "Read “Extra” at the bottom of the lesson: find π with a string and a can.",
      introduction: {
        newToday: "Circles: circumference is π × diameter, area is π × radius × radius.",
        buildsOn: "Yesterday's triangles and Day 33's around vs. inside.",
        whyItMatters:
          "Wheels, pizzas, clocks, and round tables all use π.",
      },
      learn: {
        title: "Around and inside",
        read: "Read the lesson below and label a radius, a diameter, and the circumference.",
        readDone: "You can say both circle rules without looking.",
        example:
          "Copy the 3 examples (diameter, radius, area), writing each step.",
        exampleDone: "3 complete examples are written.",
        practice:
          "Do only the 4 problems marked GUIDED on the sheet (1, 5, 9, 10).",
        practiceDone: "Each GUIDED answer shows its first step.",
      },
      practice: {
        title: "One rule at a time",
        finish: "Finish the other 8 problems: circumference, then area, then diameter.",
        finishDone: "All 12 answers are written with their work.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked right or circled without copying.",
        correct: "Redo each miss, and check radius vs. diameter.",
        correctDone: "Every miss has a corrected answer with work.",
      },
      apply: {
        title: "World: the Gettysburg Address",
        review:
          "Read the World block. Find Pennsylvania and Richmond, Virginia on a map.",
        reviewDone: "You can say what caused the Civil War.",
        task: "Complete Thursday's World sheet.",
        taskDone: "Every World question has an answer.",
        explain:
          "Write one sentence on what “government of the people” means to you.",
        explainDone: "One complete sentence gives a reason.",
      },
    },
    "12:30-tv",
  ),
  "2026-11-20": fullDay(
    {
      material: "Friday • Day 51 double-sided negatives sheet",
      extraMaterials: ["World • Friday children's rights sheet"],
      deeper:
        "Read “Extra” at the bottom of the lesson: the pattern that proves − × − = +.",
      introduction: {
        newToday: "Multiplying and dividing negatives: same signs +, different signs −.",
        buildsOn: "Day 37's integers: adding and subtracting through zero.",
        whyItMatters:
          "Debts, temperatures, and losses are negative numbers that get multiplied.",
      },
      learn: {
        title: "Fix the sign last",
        read: "Read the lesson below and copy the sign table.",
        readDone: "You can say the sign rule without looking.",
        example:
          "Copy the 3 examples (times, divide, three numbers), writing the sign step.",
        exampleDone: "3 complete examples are written.",
        practice:
          "Do only the 4 problems marked GUIDED on the sheet (1, 5, 9, 10).",
        practiceDone: "Each GUIDED answer shows its first step.",
      },
      practice: {
        title: "One step at a time",
        finish: "Finish the other 8 problems: multiply, then divide, then three numbers.",
        finishDone: "All 12 answers are written with their work.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked right or circled without copying.",
        correct: "Redo each miss: numbers first, then count the minus signs.",
        correctDone: "Every miss has a corrected answer with work.",
      },
      apply: {
        title: "World: children's rights",
        review:
          "Read the World block. Find Pakistan on a map.",
        reviewDone: "You can name 2 rights every child has.",
        task: "Complete Friday's World sheet.",
        taskDone: "Every World question has an answer.",
        explain:
          "Write one sentence on which right matters most to you, and why.",
        explainDone: "One complete sentence gives a reason.",
      },
    },
    "12:30",
  ),
  "2026-11-23": fullDay(
    {
      material: "Monday • Day 52 double-sided angles sheet",
      extraMaterials: ["World • Monday Flint water sheet"],
      deeper:
        "Read “Extra” at the bottom of the lesson: find a right, acute, and obtuse angle in the room.",
      introduction: {
        newToday: "Angles add up: 180° in a triangle, 180° on a line, 360° in a quadrilateral.",
        buildsOn: "Day 49's triangles: today is about their corners, not their area.",
        whyItMatters:
          "Roofs, ramps, and anything you build have to meet at the right angle.",
      },
      learn: {
        title: "Three totals",
        read: "Read the lesson and copy the table of three totals.",
        readDone: "You can say all 3 totals without looking.",
        example:
          "Copy the 3 examples (triangle, line, quadrilateral), writing each subtraction.",
        exampleDone: "3 complete examples are written.",
        practice:
          "Do only the 4 problems marked GUIDED on the sheet (1, 5, 9, 10).",
        practiceDone: "Each GUIDED answer shows its first step.",
      },
      practice: {
        title: "One shape at a time",
        finish: "Finish the other 8 problems: triangles, then lines, then quadrilaterals.",
        finishDone: "All 12 answers are written with their work.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked right or circled without copying.",
        correct: "Redo each miss and name which total you used: 180 or 360.",
        correctDone: "Every miss has a corrected answer with work.",
      },
      apply: {
        title: "World: Flint's water",
        review:
          "Read the World block. Find Michigan and Flint on a map.",
        reviewDone: "You can say why the water became dangerous.",
        task: "Complete Monday's World sheet.",
        taskDone: "Every World question has an answer.",
        explain:
          "Write one sentence on why it mattered that officials ignored the residents.",
        explainDone: "One complete sentence gives a reason.",
      },
    },
    "12:30-tv",
  ),
  "2026-11-24": fullDay(
    {
      material: "Tuesday • Day 53 double-sided right-triangle sheet",
      extraMaterials: ["World • Tuesday evolution sheet"],
      deeper:
        "Read “Extra” at the bottom of the lesson: draw a 3-4-5 triangle and measure it.",
      introduction: {
        newToday: "The Pythagorean theorem: a² + b² = c² in a right triangle.",
        buildsOn: "Yesterday's angles: a right angle is the 90° corner.",
        whyItMatters:
          "Diagonals, ladders, and screen sizes all use this rule.",
      },
      learn: {
        title: "The long side",
        read: "Read the lesson and label legs and hypotenuse on a sketch.",
        readDone: "You can say which side is c.",
        example:
          "Copy the 3 examples (3-4-5, 6-8-10, missing leg), writing each square.",
        exampleDone: "3 complete examples are written.",
        practice:
          "Do only the 4 problems marked GUIDED on the sheet (1, 5, 9, 10).",
        practiceDone: "Each GUIDED answer shows its first step.",
      },
      practice: {
        title: "Square, then unsquare",
        finish: "Finish the other 8 problems: hypotenuse, then missing leg, then checks.",
        finishDone: "All 12 answers are written with their work.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked right or circled without copying.",
        correct: "Redo each miss: square first, then take the square root.",
        correctDone: "Every miss has a corrected answer with work.",
      },
      apply: {
        title: "World: Darwin and evolution",
        review:
          "Read the World block. Find the Galápagos Islands and Ecuador on a map.",
        reviewDone: "You can say what natural selection means.",
        task: "Complete Tuesday's World sheet.",
        taskDone: "Every World question has an answer.",
        explain:
          "Write one sentence on why social Darwinism is not science.",
        explainDone: "One complete sentence gives a reason.",
      },
    },
    "12:30-tv",
  ),
  "2026-11-30": halfMorning(
    {
      material: "Monday • Day 54 short angles sheet",
      fromDad:
        "You have been doing great. The last stretch was a lot of new math, and you kept showing up for it. This morning is half bar mitzvah and half one calm idea. At 12:00 you are done.",
      deeper: "The extra on the desk is optional, and only after 12:00.",
      introduction: {
        newToday: "A calm pair of angles: 90° and 180°.",
        buildsOn: "Day 52: angles in a triangle already add to 180.",
        whyItMatters: "Corners and straight edges are the two totals you need.",
      },
      learn: {
        title: "Two totals",
        read: "Read the short lesson. One example of each total.",
        readDone: "You can say 90 and 180 without looking.",
        example: "Copy the 35° corner and the 110° line.",
        exampleDone: "Both subtractions are written.",
        practice: "The sheet is the practice.",
        practiceDone: "The guided problems show a first step.",
      },
      practice: {
        title: "The sheet",
        finish: "Finish the sheet: right angles, then straight lines.",
        finishDone: "All 8 answers are written.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked or circled.",
        correct: "Redo a miss once. Then leave it.",
        correctDone: "Each miss has one retry.",
      },
      apply: {
        title: "World, inside the lesson",
        review: "The World section is short and is on the exam.",
        reviewDone: "You can say the World idea in one sentence.",
        task: "No separate World sheet today.",
        taskDone: "The lesson is enough.",
        explain: "One sentence is enough if you want to write one.",
        explainDone: "Written or said.",
      },
    },
    { verse: "Exodus 36:8, the first verse", job: "Start here if you weren't sure which verse. Listen once, hum, one recording. School after only if you want it." },
  ),
  "2026-12-01": chantOnly(
    {
      material: "Tuesday • Day 55 short clock sheet",
      fromDad:
        "You asked for a day that is only bar mitzvah, and this is that day. Start wherever you want. A good order is Exodus 36:8 first, then one verse you want Dad to hear. Send him that take. The school lesson is on this page if you change your mind. You don't have to.",
      deeper: "The clock lesson is optional. The morning is the chanting.",
      introduction: {
        newToday: "The whole morning is bar mitzvah chanting. School is optional.",
        buildsOn: "The verses you already know. Exodus 36:8 is the first verse of the aliyah.",
        whyItMatters: "You asked for a day that is only the chanting, so the recommendation is exactly that.",
      },
      learn: {
        title: "Finish the hour",
        read: "Read the lesson and the three examples.",
        readDone: "You can say why 2:15 to 3:00 is 45 minutes.",
        example: "Copy the three examples, with the minutes written out.",
        exampleDone: "3 examples are written.",
        practice: "The sheet is the practice.",
        practiceDone: "The guided problems show a first step.",
      },
      practice: {
        title: "The sheet",
        finish: "Finish the sheet. Count, don't guess.",
        finishDone: "All 8 answers are written.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked or circled.",
        correct: "Redo a miss once. Then leave it.",
        correctDone: "Each miss has one retry.",
      },
      apply: {
        title: "World, inside the lesson",
        review: "The World section is short and is on the exam.",
        reviewDone: "You can say the World idea in one sentence.",
        task: "No separate World sheet today.",
        taskDone: "The lesson is enough.",
        explain: "One sentence is enough if you want to write one.",
        explainDone: "Written or said.",
      },
    },
  ),
  "2026-12-02": halfMorning(
    {
      material: "Wednesday • Day 56 short perimeter sheet",
      fromDad:
        "You have been doing great. The last stretch was a lot of new math, and you kept showing up for it. This morning is half bar mitzvah and half one calm idea. At 12:00 you are done.",
      deeper: "The extra on the desk is optional, and only after 12:00.",
      introduction: {
        newToday: "Perimeter: the distance around the outside.",
        buildsOn: "Day 34's area is the inside. Today is only the outside.",
        whyItMatters: "Fences, frames, and borders are perimeters.",
      },
      learn: {
        title: "Around, not inside",
        read: "Read the lesson. Notice when not to multiply for area.",
        readDone: "You can say the rectangle rule and the triangle rule.",
        example: "Copy the 5 by 3 rectangle and the 3-4-5 triangle.",
        exampleDone: "Both perimeters are written.",
        practice: "The sheet is the practice.",
        practiceDone: "The guided problems show a first step.",
      },
      practice: {
        title: "The sheet",
        finish: "Finish the sheet. If you multiplied, check that you meant to.",
        finishDone: "All 8 answers are written.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked or circled.",
        correct: "Redo a miss once. Then leave it.",
        correctDone: "Each miss has one retry.",
      },
      apply: {
        title: "World, inside the lesson",
        review: "The World section is short and is on the exam.",
        reviewDone: "You can say the World idea in one sentence.",
        task: "No separate World sheet today.",
        taskDone: "The lesson is enough.",
        explain: "One sentence is enough if you want to write one.",
        explainDone: "Written or said.",
      },
    },
    { verse: "Exodus 36:19, solo", job: "The tunes from yesterday. One recording you are willing to keep." },
  ),
  "2026-12-03": halfMorning(
    {
      material: "Thursday • Day 57 short place-value sheet",
      fromDad:
        "You have been doing great. The last stretch was a lot of new math, and you kept showing up for it. This morning is half bar mitzvah and half one calm idea. At 12:00 you are done.",
      deeper: "The extra on the desk is optional, and only after 12:00.",
      introduction: {
        newToday: "×10, ×100, and ÷10 by moving zeros.",
        buildsOn: "Place value: each place is worth ten times the one on its right.",
        whyItMatters: "Money, metric units, and big round numbers all use this.",
      },
      learn: {
        title: "Zeros only",
        read: "Read the lesson. Three moves, no long multiplication.",
        readDone: "You can say how many zeros for ×10 and for ×100.",
        example: "Copy 34 × 10, 34 × 100, and 340 ÷ 10.",
        exampleDone: "3 answers are written.",
        practice: "The sheet is the practice.",
        practiceDone: "The guided problems show a first step.",
      },
      practice: {
        title: "The sheet",
        finish: "Finish the sheet.",
        finishDone: "All 8 answers are written.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked or circled.",
        correct: "Redo a miss once. Then leave it.",
        correctDone: "Each miss has one retry.",
      },
      apply: {
        title: "World, inside the lesson",
        review: "The World section is short and is on the exam.",
        reviewDone: "You can say the World idea in one sentence.",
        task: "No separate World sheet today.",
        taskDone: "The lesson is enough.",
        explain: "One sentence is enough if you want to write one.",
        explainDone: "Written or said.",
      },
    },
    { verse: "Exodus 36:14, tunes you know", job: "Two pashta marks are sung once. The second mark shows the stress. One recording." },
  ),
  "2026-12-04": halfMorning(
    {
      material: "Friday • Day 58 short review sheet",
      fromDad:
        "You have been doing great. The last stretch was a lot of new math, and you kept showing up for it. This morning is half bar mitzvah and half one calm idea. At 12:00 you are done.",
      deeper: "The extra on the desk is optional, and only after 12:00.",
      introduction: {
        newToday: "A short lap of this week: 90, 180, minutes, perimeter.",
        buildsOn: "Monday through Thursday. Nothing new today.",
        whyItMatters: "A familiar page is how you notice that you learned it.",
      },
      learn: {
        title: "Nothing new",
        read: "Read the table in the lesson once.",
        readDone: "You can say all four moves.",
        example: "Write one example of your own for any two of them.",
        exampleDone: "2 examples are written.",
        practice: "The sheet is the practice.",
        practiceDone: "The guided problems show a first step.",
      },
      practice: {
        title: "The sheet",
        finish: "Finish the review sheet.",
        finishDone: "All 8 answers are written.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked or circled.",
        correct: "Redo a miss once. Then leave it.",
        correctDone: "Each miss has one retry.",
      },
      apply: {
        title: "World, inside the lesson",
        review: "The World section is short and is on the exam.",
        reviewDone: "You can say the World idea in one sentence.",
        task: "No separate World sheet today.",
        taskDone: "The lesson is enough.",
        explain: "One sentence is enough if you want to write one.",
        explainDone: "Written or said.",
      },
    },
    { verse: "Exodus 36:9, new tunes", job: "geresh, munach, revia. One recording, then stop. Candles are this evening." },
  ),
  "2026-12-07": halfMorning(
    {
      material: "Monday • Day 59 short fractions sheet",
      fromDad:
        "You have been doing great. The last stretch was a lot of new math, and you kept showing up for it. This morning is half bar mitzvah and half one calm idea. At 12:00 you are done.",
      deeper: "The extra on the desk is optional, and only after 12:00.",
      introduction: {
        newToday: "Add fractions only when the bottoms match.",
        buildsOn: "You know a fraction is a count of pieces.",
        whyItMatters: "Recipes and rulers both add pieces of the same size.",
      },
      learn: {
        title: "Add the tops",
        read: "Read the lesson. Do not add the bottoms.",
        readDone: "You can say why 2/8 + 3/8 is 5/8.",
        example: "Copy both examples.",
        exampleDone: "2 additions are written.",
        practice: "The sheet is the practice.",
        practiceDone: "The guided problems show a first step.",
      },
      practice: {
        title: "The sheet",
        finish: "Finish the sheet.",
        finishDone: "All 8 answers are written.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked or circled.",
        correct: "Redo a miss once. Then leave it.",
        correctDone: "Each miss has one retry.",
      },
      apply: {
        title: "World, inside the lesson",
        review: "The World section is short and is on the exam.",
        reviewDone: "You can say the World idea in one sentence.",
        task: "No separate World sheet today.",
        taskDone: "The lesson is enough.",
        explain: "One sentence is enough if you want to write one.",
        explainDone: "Written or said.",
      },
    },
    { verse: "Exodus 36:15, twin of 36:9", job: "Same opening tune, a different middle. No new mark. One solo." },
  ),
  "2026-12-08": halfMorning(
    {
      material: "Tuesday • Day 60 short shares sheet",
      fromDad:
        "You have been doing great. The last stretch was a lot of new math, and you kept showing up for it. This morning is half bar mitzvah and half one calm idea. At 12:00 you are done.",
      deeper: "The extra on the desk is optional, and only after 12:00.",
      introduction: {
        newToday: "A fraction of a number: divide, then multiply.",
        buildsOn: "Yesterday's pieces. Today the whole thing is a number of them.",
        whyItMatters: "Sales, recipes, and sharing a cost all sound like this.",
      },
      learn: {
        title: "Divide first",
        read: "Read the lesson and the three examples.",
        readDone: "You can say why you divide before you multiply.",
        example: "Copy 1/2 of 18 and 3/4 of 20.",
        exampleDone: "Both answers are written.",
        practice: "The sheet is the practice.",
        practiceDone: "The guided problems show a first step.",
      },
      practice: {
        title: "The sheet",
        finish: "Finish the sheet.",
        finishDone: "All 8 answers are written.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked or circled.",
        correct: "Redo a miss once. Then leave it.",
        correctDone: "Each miss has one retry.",
      },
      apply: {
        title: "World, inside the lesson",
        review: "The World section is short and is on the exam.",
        reviewDone: "You can say the World idea in one sentence.",
        task: "No separate World sheet today.",
        taskDone: "The lesson is enough.",
        explain: "One sentence is enough if you want to write one.",
        explainDone: "Written or said.",
      },
    },
    { verse: "Exodus 36:11, new tunes", job: "geresh, munach, revia, and two zakef katan in a row. Hum, then one recording." },
  ),
  "2026-12-09": halfMorning(
    {
      material: "Wednesday • Day 61 short change sheet",
      fromDad:
        "You have been doing great. The last stretch was a lot of new math, and you kept showing up for it. This morning is half bar mitzvah and half one calm idea. At 12:00 you are done.",
      deeper: "The extra on the desk is optional, and only after 12:00.",
      introduction: {
        newToday: "Making change, worked in cents.",
        buildsOn: "Subtraction, and 100 cents in a dollar.",
        whyItMatters: "Every time you pay with a bill, this is the question.",
      },
      learn: {
        title: "One unit",
        read: "Read the lesson. Turn both amounts into cents first.",
        readDone: "You can say why $10.00 is 1,000 cents.",
        example: "Copy the $10.00 minus $7.25 example.",
        exampleDone: "The subtraction is written in cents.",
        practice: "The sheet is the practice.",
        practiceDone: "The guided problems show a first step.",
      },
      practice: {
        title: "The sheet",
        finish: "Finish the sheet.",
        finishDone: "All 8 answers are written.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked or circled.",
        correct: "Redo a miss once. Then leave it.",
        correctDone: "Each miss has one retry.",
      },
      apply: {
        title: "World, inside the lesson",
        review: "The World section is short and is on the exam.",
        reviewDone: "You can say the World idea in one sentence.",
        task: "No separate World sheet today.",
        taskDone: "The lesson is enough.",
        explain: "One sentence is enough if you want to write one.",
        explainDone: "Written or said.",
      },
    },
    { verse: "Exodus 36:11, solo", job: "Yesterday's verse, one recording." },
  ),
  "2026-12-10": halfMorning(
    {
      material: "Thursday • Day 62 short temperature sheet",
      fromDad:
        "You have been doing great. The last stretch was a lot of new math, and you kept showing up for it. This morning is half bar mitzvah and half one calm idea. At 12:00 you are done.",
      deeper: "The extra on the desk is optional, and only after 12:00.",
      introduction: {
        newToday: "Temperature up and down, through zero.",
        buildsOn: "Day 37's number line. A fall is a negative move.",
        whyItMatters: "Winter temperatures and any change that crosses zero.",
      },
      learn: {
        title: "Write the sign",
        read: "Read the lesson and both examples.",
        readDone: "You can show 3 falling by 5 on a number line.",
        example: "Copy both examples.",
        exampleDone: "Both additions are written.",
        practice: "The sheet is the practice.",
        practiceDone: "The guided problems show a first step.",
      },
      practice: {
        title: "The sheet",
        finish: "Finish the sheet. A fall gets a minus.",
        finishDone: "All 8 answers are written.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked or circled.",
        correct: "Redo a miss once. Then leave it.",
        correctDone: "Each miss has one retry.",
      },
      apply: {
        title: "World, inside the lesson",
        review: "The World section is short and is on the exam.",
        reviewDone: "You can say the World idea in one sentence.",
        task: "No separate World sheet today.",
        taskDone: "The lesson is enough.",
        explain: "One sentence is enough if you want to write one.",
        explainDone: "Written or said.",
      },
    },
    { verse: "Exodus 36:17, twin plus yetiv", job: "Twin of 36:11, plus the rare mark yetiv. One solo." },
  ),
  "2026-12-15": halfMorning(
    {
      material: "Tuesday • Day 64 short signs sheet",
      fromDad:
        "Last week went well. Fractions, change and place value are solid. Today is one small fix: minus signs, slowly. At 12:00 you are done.",
      deeper: "If you finish early, read the Bill of Rights table once more.",
      introduction: {
        newToday: "Adding and subtracting when the answer crosses zero, or starts below it.",
        buildsOn: "Day 62's temperature through zero.",
        whyItMatters: "Most of the points you lost lately were one sign.",
      },
      learn: {
        title: "Cross zero on purpose",
        read: "Read the three examples in the lesson.",
        readDone: "You can say: down to zero first, then the rest.",
        example: "Copy the three examples.",
        exampleDone: "All three are written with the sign.",
        practice: "The sheet is the practice.",
        practiceDone: "The guided problems show a first step.",
      },
      practice: {
        title: "The sheet",
        finish: "Finish the sheet. Circle every answer below zero.",
        finishDone: "All 8 answers are written.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked or circled.",
        correct: "Redo a miss once. Then leave it.",
        correctDone: "Each miss has one retry.",
      },
      apply: {
        title: "World, inside the lesson",
        review: "Read the three-document table.",
        reviewDone: "You can match 1791, 1865, 1948 to their documents.",
        task: "No separate World sheet today.",
        taskDone: "The table is enough.",
        explain: "Say one sentence on who each document is for.",
        explainDone: "Said or written.",
      },
    },
    { verse: "Exodus 36:8–13, in order", job: "The first half, verse into verse. Shadow once, then solo once. Send one recording of the half to Dad." },
  ),
  "2026-12-16": shorterMorning(halfMorning(
    {
      material: "Wednesday • Day 65 triangle sheet (6 problems)",
      fromDad:
        "You asked for a shorter day, and you got it: 9:30 to 11:15. Same idea, less of it: the half in triangle area.",
      deeper: "If you finish early, draw one rectangle and cut it into two triangles.",
      introduction: {
        newToday: "Triangle area as half of a rectangle.",
        buildsOn: "Day 49's triangles, and rectangle area.",
        whyItMatters: "Every triangle answer in November was exactly double.",
      },
      learn: {
        title: "Half the rectangle",
        read: "Read the lesson and both examples.",
        readDone: "You can say why a triangle is half a rectangle.",
        example: "Copy both examples.",
        exampleDone: "Both are written, with every step.",
        practice: "The sheet is the practice.",
        practiceDone: "The guided problems show a first step.",
      },
      practice: {
        title: "The sheet",
        finish: "Finish the sheet. Write ÷ 2 before you multiply.",
        finishDone: "All 6 answers are written.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked or circled.",
        correct: "Redo a miss once. Then leave it.",
        correctDone: "Each miss has one retry.",
      },
      apply: {
        title: "World, inside the lesson",
        review: "Read the Boston Tea Party paragraph.",
        reviewDone: "You can say what no taxation without representation means.",
        task: "No separate World sheet today.",
        taskDone: "The lesson is enough.",
        explain: "One sentence is enough if you want to write one.",
        explainDone: "Written or said.",
      },
    },
    { verse: "Exodus 36:14–19, in order", job: "The second half, with two twins. First recording of 36:16 to 36:19. Send one recording of the half to Dad." },
  )),
  "2026-12-17": halfMorning(
    {
      material: "Thursday • Day 66 short percent sheet",
      fromDad:
        "You know all twelve verses. Today they become one reading. School is percent, which is a fraction you already get right. Tomorrow is off.",
      deeper: "If you finish early, find 10% of three prices in the house.",
      introduction: {
        newToday: "Percent of a number, as a fraction.",
        buildsOn: "A fraction of a number (Day 60), right every time.",
        whyItMatters: "Sales, tips and tests all use percent.",
      },
      learn: {
        title: "Percent is out of 100",
        read: "Read the lesson and both examples.",
        readDone: "You can say 25% is 1/4 and 75% is 3/4.",
        example: "Copy both examples.",
        exampleDone: "Both are written, with every step.",
        practice: "The sheet is the practice.",
        practiceDone: "The guided problems show a first step.",
      },
      practice: {
        title: "The sheet",
        finish: "Finish the sheet. Write the fraction first.",
        finishDone: "All 8 answers are written.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked or circled.",
        correct: "Redo a miss once. Then leave it.",
        correctDone: "Each miss has one retry.",
      },
      apply: {
        title: "World, inside the lesson",
        review: "Read the Wright brothers paragraph.",
        reviewDone: "You can say what happened at Kitty Hawk in 1903.",
        task: "No separate World sheet today.",
        taskDone: "The lesson is enough.",
        explain: "One sentence is enough if you want to write one.",
        explainDone: "Written or said.",
      },
    },
    { verse: "The whole aliyah, 36:8–19", job: "Start to finish. Shadow once, then one solo take for Dad. If a verse slips, keep going." },
  ),
  "2026-12-14": halfMorning(
    {
      material: "Monday • Day 63 short two-week-review sheet",
      fromDad:
        "You have been doing great. The last stretch was a lot of new math, and you kept showing up for it. This morning is half bar mitzvah and half one calm idea. At 12:00 you are done.",
      deeper: "The extra on the desk is optional, and only after 12:00.",
      introduction: {
        newToday: "A calm lap of both short weeks.",
        buildsOn: "Everything since November 30. Nothing new.",
        whyItMatters: "You get to see the two weeks as one stretch you finished.",
      },
      learn: {
        title: "Look back",
        read: "Read the two tables in the lesson.",
        readDone: "You can say one move from each week.",
        example: "Write one example from each week.",
        exampleDone: "2 examples are written.",
        practice: "The sheet is the practice.",
        practiceDone: "The guided problems show a first step.",
      },
      practice: {
        title: "The sheet",
        finish: "Finish the review sheet.",
        finishDone: "All 8 answers are written.",
        check: "Check with the answer side.",
        checkDone: "Every answer is marked or circled.",
        correct: "Redo a miss once. Then leave it.",
        correctDone: "Each miss has one retry.",
      },
      apply: {
        title: "World, inside the lesson",
        review: "The World section is short and is on the exam.",
        reviewDone: "You can say the World idea in one sentence.",
        task: "No separate World sheet today.",
        taskDone: "The lesson is enough.",
        explain: "One sentence is enough if you want to write one.",
        explainDone: "Written or said.",
      },
    },
    { verse: "Exodus 36:12, a rare pair", job: "zinor, munach, segol. One recording." },
  ),
};
