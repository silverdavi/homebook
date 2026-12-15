#!/usr/bin/env python3
"""Build Nov 9–20 duplex letter sheets: math practice and World.

Usage: build-2026-11-09-to-13.py [date ...]   (default: every date below)
Practice problems come from the generated JSON (random_days.py), never by hand.
"""

import importlib.util
import json
import sys
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas

HERE = Path(__file__).resolve().parent
GENERATED = Path(__file__).resolve().parents[3] / "apps/web/lib/daily/content/generated"


def load(name):
    spec = importlib.util.spec_from_file_location(name.replace("-", "_"), HERE / name)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


last = load("build-2026-10-27-to-30.py")
sheets, text, LEFT, RIGHT = last.sheets, last.text, last.LEFT, last.RIGHT


def examples(*lines):
    def draw(c):
        c.setFillColor(HexColor("#f1f5f9"))
        c.roundRect(LEFT, 520, RIGHT - LEFT, 90, 8, fill=1, stroke=0)
        colors = ["#4338ca", "#b45309", "#047857", "#000000"]
        for i, line in enumerate(lines):
            text(c, LEFT + 12, 592 - 20 * i, line, 10 if i < 3 else 9.5, color=HexColor(colors[i]))
    return draw


MATH = {
    "2026-11-09": (
        sheets.Sheet("2026-11-09", 44, "Volume — how much a box holds", "volume",
                     "Volume = length × width × height.  Missing height = volume ÷ base.", []),
        examples("Box 4 × 3 × 2  →  base 4 × 3 = 12  →  12 × 2 = 24 cm³",
                 "Cube with 5 cm sides  →  5 × 5 × 5 = 125 cm³",
                 "60 cm³, base 5 × 3  →  base 15  →  60 ÷ 15 = 4 cm tall",
                 "cm³ = cubes 1 cm on each side.  1 cm³ of water = 1 mL."),
        495,
    ),
    "2026-11-10": (
        sheets.Sheet("2026-11-10", 45, "One-step equations — undo it", "equations",
                     "Do the opposite to BOTH sides:  + ↔ −   × ↔ ÷.  Check by putting x back in.", []),
        examples("x + 4 = 10  →  subtract 4 from both sides  →  x = 6",
                 "x − 3 = 8  →  add 3  →  x = 11          5x = 35  →  divide by 5  →  x = 7",
                 "x ÷ 2 = 9  →  multiply by 2  →  x = 18       6x = 42 tickets  →  x = 7",
                 "Check: 6 + 4 = 10 ✓   Put your answer back in every time."),
        495,
    ),
    "2026-11-12": (
        sheets.Sheet("2026-11-12", 46, "Order of operations", "order-of-operations",
                     "1. Brackets   2. × and ÷, left to right   3. + and −, left to right", []),
        examples("5 + 2 × 3  →  2 × 3 = 6 first  →  5 + 6 = 11   (not 21)",
                 "(5 + 2) × 3  →  brackets first: 7  →  7 × 3 = 21",
                 "4 × 6 − 12 ÷ 3  →  24 and 4  →  24 − 4 = 20",
                 "Tip: underline every × and ÷ part first."),
        495,
    ),
    "2026-11-16": (
        sheets.Sheet("2026-11-16", 47, "Speed, distance, and time", "speed",
                     "Distance = speed × time.   Speed = distance ÷ time.   Time = distance ÷ speed.", []),
        examples("Bus: 50 km/h for 3 h  →  50 × 3 = 150 km",
                 "Train: 240 km in 4 h  →  240 ÷ 4 = 60 km/h",
                 "Car: 180 km at 60 km/h  →  180 ÷ 60 = 3 h",
                 "Triangle: D on top, S and T below. Cover the one you want."),
        495,
    ),
    "2026-11-17": (
        sheets.Sheet("2026-11-17", 48, "Review — the whole week", "review",
                     "Volume: l × w × h.  Equations: undo.  Order: ( ) × ÷ + −.  Speed: D = S × T.", []),
        examples("Volume: 4 × 3 × 2 = 24 cm³     Missing height: 60 ÷ (5 × 3) = 4 cm",
                 "Equation: x − 3 = 8  →  add 3 to both sides  →  x = 11",
                 "Order: 5 + 2 × 3 = 11     Speed: 240 km in 4 h = 60 km/h",
                 "Problems 1–3 volume, 4–6 equations, 7–9 order, 10–12 speed."),
        495,
    ),
    "2026-11-18": (
        sheets.Sheet("2026-11-18", 49, "Area of a triangle", "triangles",
                     "Area = base × height ÷ 2.   Missing height = area × 2 ÷ base.", []),
        examples("Base 10, height 7  →  10 × 7 = 70  →  70 ÷ 2 = 35 cm²",
                 "8 × 5 rectangle cut corner to corner  →  40 ÷ 2 = 20 cm² each",
                 "Area 30, base 12  →  30 × 2 = 60  →  60 ÷ 12 = 5 cm tall",
                 "Height goes straight up at a right angle. NOT the slanted side."),
        495,
    ),
    "2026-11-19": (
        sheets.Sheet("2026-11-19", 50, "Circles and π", "circles",
                     "π ≈ 3.14.   Circumference = 3.14 × diameter = 2 × 3.14 × radius.   Area = 3.14 × r × r.", []),
        examples("Diameter 10  →  3.14 × 10 = 31.4 cm around",
                 "Radius 5  →  2 × 3.14 × 5 = 31.4 cm around (same circle!)",
                 "Radius 3  →  3 × 3 = 9  →  9 × 3.14 = 28.26 cm² inside",
                 "Area uses the RADIUS. Given a diameter? Halve it first."),
        495,
    ),
    "2026-11-20": (
        sheets.Sheet("2026-11-20", 51, "Multiplying and dividing negatives", "negatives",
                     "Numbers first, then the sign:  same signs → +   different signs → −", []),
        examples("(−3) × 4  →  12, different signs  →  −12",
                 "(−3) × (−4)  →  12, same signs  →  12        (−20) ÷ 5 = −4",
                 "(−2) × (−3) × (−4)  →  24, three minus signs (odd)  →  −24",
                 "Three numbers: count the minus signs. Even → +.  Odd → −."),
        495,
    ),
    "2026-11-23": (
        sheets.Sheet("2026-11-23", 52, "Angles that add up", "angles",
                     "Triangle and straight line: 180°.   Quadrilateral: 360°.", []),
        examples("Triangle 50° and 60°  →  180 − 50 − 60 = 70°",
                 "Straight line split by 40°  →  180 − 40 = 140°",
                 "Quadrilateral 90°, 80°, 70°  →  360 − 240 = 120°",
                 "Right = 90°. Acute is smaller. Obtuse is between 90° and 180°."),
        495,
    ),
    "2026-11-24": (
        sheets.Sheet("2026-11-24", 53, "The Pythagorean theorem", "right-triangles",
                     "Right triangle: a² + b² = c².  c is the hypotenuse, the longest side.", []),
        examples("Legs 3 and 4  →  9 + 16 = 25 = 5²  →  hypotenuse 5",
                 "Legs 6 and 8  →  3-4-5 doubled  →  hypotenuse 10",
                 "Hypotenuse 13, leg 5  →  169 − 25 = 144 = 12²  →  other leg 12",
                 "Check: shorter² + shorter² = longest².  6-7-10 fails: 85 ≠ 100."),
        495,
    ),
    "2026-11-30": (
        sheets.Sheet("2026-11-30", 54, "90 and 180", "angles-90-180",
                     "Right angle: subtract from 90.   Straight line: subtract from 180.", []),
        examples("Corner, one angle 35°  →  90 − 35 = 55°",
                 "Straight line, one angle 110°  →  180 − 110 = 70°",
                 "Same subtraction you already know. Only the total changes.",
                 "If the picture is a corner, use 90. If it is a line, use 180."),
        495,
    ),
    "2026-12-01": (
        sheets.Sheet("2026-12-01", 55, "Minutes between two times", "elapsed-time",
                     "An hour is 60 minutes. Finish the first hour, then add what is left.", []),
        examples("2:15 to 3:00  →  45 minutes",
                 "9:30 to 10:10  →  30 to the hour, plus 10  →  40 minutes",
                 "1:00 to 2:15  →  60 + 15 = 75 minutes",
                 "Don't treat an hour as 100."),
        495,
    ),
    "2026-12-02": (
        sheets.Sheet("2026-12-02", 56, "Perimeter — around the outside", "perimeter",
                     "Rectangle: 2 × (length + width).   Triangle: add the three sides.", []),
        examples("Rectangle 5 by 3  →  2 × (5 + 3) = 16",
                 "Triangle 3, 4, 5  →  3 + 4 + 5 = 12",
                 "Perimeter is the outside. Area is the inside.",
                 "If you multiplied two sides, check that you meant area."),
        495,
    ),
    "2026-12-03": (
        sheets.Sheet("2026-12-03", 57, "Zeros: ×10, ×100, ÷10", "place-value",
                     "×10 one zero.   ×100 two zeros.   ÷10 takes one zero off.", []),
        examples("34 × 10 = 340",
                 "34 × 100 = 3,400",
                 "340 ÷ 10 = 34",
                 "No long multiplication today."),
        495,
    ),
    "2026-12-04": (
        sheets.Sheet("2026-12-04", 58, "This week, once more", "week-review",
                     "90 or 180.   Minutes on a clock.   Perimeter around the outside.", []),
        examples("Right angle 35°  →  the other is 55°",
                 "9:30 to 10:10  →  40 minutes",
                 "Rectangle 5 by 3  →  perimeter 16",
                 "Nothing new. A familiar page is the point."),
        495,
    ),
    "2026-12-07": (
        sheets.Sheet("2026-12-07", 59, "Same bottom, add the top", "same-denominator",
                     "Add the numerators. The denominator stays.", []),
        examples("2/8 + 3/8 = 5/8",
                 "1/5 + 2/5 = 3/5",
                 "Not 5/16. The pieces did not get smaller.",
                 "Different bottoms are not today's problem."),
        495,
    ),
    "2026-12-08": (
        sheets.Sheet("2026-12-08", 60, "A fraction of a number", "fraction-of",
                     "Divide by the bottom. Then multiply by the top.", []),
        examples("1/2 of 18  →  18 ÷ 2 = 9",
                 "3/4 of 20  →  20 ÷ 4 = 5, then 5 × 3 = 15",
                 "2/5 of 30  →  6 × 2 = 12",
                 "Divide first."),
        495,
    ),
    "2026-12-09": (
        sheets.Sheet("2026-12-09", 61, "Making change, in cents", "change",
                     "A dollar is 100 cents. Change = paid minus cost.", []),
        examples("$10.00 is 1,000 cents. $7.25 is 725 cents.",
                 "1,000 − 725 = 275 cents, which is $2.75",
                 "Stay in cents until the subtraction is done.",
                 "Paid minus cost. That is the whole idea."),
        495,
    ),
    "2026-12-10": (
        sheets.Sheet("2026-12-10", 62, "Temperature through zero", "temperature",
                     "A rise is +.   A fall is −.   Zero is a mark you may cross.", []),
        examples("3° falls 5  →  3 − 5 = −2°",
                 "−1° rises 4  →  −1 + 4 = 3°",
                 "Write the change with its sign, then add.",
                 "Passing zero is allowed."),
        495,
    ),
    "2026-12-15": (
        sheets.Sheet("2026-12-15", 64, "Signs, slowly", "signs",
                     "Cross zero on purpose: down to 0 first, then the rest.", []),
        examples("3 + (−8):  down 3 to 0, then 5 more  →  −5",
                 "(−4) + (−3):  both down  →  −7",
                 "5 − (−2):  minus a minus is plus  →  7",
                 "Did I cross zero, and by how much?"),
        495,
    ),
    "2026-12-16": (
        sheets.Sheet("2026-12-16", 65, "A triangle is half a rectangle", "triangle-half",
                     "Triangle area = base × height ÷ 2.   Write the ÷ 2 first.", []),
        examples("Rectangle 10 × 6 = 60  →  one triangle = 30",
                 "Base 8, height 5:  8 × 5 ÷ 2 = 20",
                 "Area 24, base 8:  24 × 2 = 48,  48 ÷ 8 = 6",
                 "The multiplying was never the problem. The half was."),
        495,
    ),
    "2026-12-17": (
        sheets.Sheet("2026-12-17", 66, "Percent is a fraction you know", "percent",
                     "10% = 1/10   20% = 1/5   25% = 1/4   50% = 1/2   75% = 3/4", []),
        examples("10% of 70:  70 ÷ 10 = 7",
                 "25% of 80:  80 ÷ 4 = 20",
                 "75% of 40:  40 ÷ 4 = 10,  × 3 = 30",
                 "Write the fraction first, then do what you already know."),
        495,
    ),
    "2026-12-11": (
        sheets.Sheet("2026-12-11", 63, "Two calm weeks", "two-week-review",
                     "Tops stay, bottoms stay. Of: divide then multiply. Change: subtract. Temperature: through zero.", []),
        examples("2/8 + 3/8 = 5/8",
                 "3/4 of 20 = 15",
                 "$5.00 − $3.50 = 150 cents",
                 "4° falls 7  →  −3°. You already know this."),
        495,
    ),

}

WORLD = {
    "2026-11-09": (
        "2026-11-09-world-berlin-wall.pdf", "MONDAY  •  WORLD  •  THE BERLIN WALL", "A city cut in two",
        [("Berlin", "Germany", "split by the Wall, 1961–1989"),
         ("East Germany", "Soviet side", "built the Wall to stop people leaving"),
         ("Leipzig", "East Germany", "Monday protests, 1989"),
         ("Soviet Union", "1922–1991", "broke into 15 countries in 1991")],
        "November 9, 1989: the Wall falls",
        ["Cold War (about 1947–1991): US vs. Soviet Union, nuclear and space races",
         "Peaceful protests + a border opened by mistake  •  Germany reunited 1990"],
        [("Year the Wall went up", "1961"), ("Date the Wall fell", "November 9, 1989"),
         ("Years the Wall stood", "28"), ("The Wall was built to stop", "East Germans leaving"),
         ("Countries the Soviet Union split into", "15"), ("Capital of Germany today", "Berlin")],
    ),
    "2026-11-10": (
        "2026-11-10-world-fair-wages.pdf", "TUESDAY  •  WORLD  •  FAIR WAGES", "What is fair pay?",
        [("$7.25", "US federal", "minimum wage, unchanged since 2009"),
         ("New York", "2012", "fast-food workers start the Fight for $15"),
         ("Bangladesh", "Rana Plaza, 2013", "factory collapse: 1,134 workers died"),
         ("Fair Trade", "label", "farmers paid a fair price; no child labor")],
        "Workers together",
        ["Union: workers who bargain together with their employer",
         "Living wage: enough for rent, food, and basics where you live"],
        [("US federal minimum wage", "$7.25"), ("Year it was last raised", "2009"),
         ("Where Rana Plaza collapsed", "Bangladesh"), ("Workers bargaining together", "A union"),
         ("Fight for $15 began in (city)", "New York"), ("Why a fixed wage loses value", "Prices rise (inflation)")],
    ),
    "2026-11-12": (
        "2026-11-12-world-wwi.pdf", "THURSDAY  •  WORLD  •  WORLD WAR I", "The eleventh hour",
        [("Sarajevo", "1914", "the shooting that started the war"),
         ("Western Front", "Belgium, France", "trench warfare for years"),
         ("India", "British colony", "over a million soldiers fought"),
         ("Flanders", "Belgium", "poppies and the poem, 1915")],
        "11 a.m., November 11, 1918: the fighting stops",
        ["About 20 million died  •  Ottoman, Austro-Hungarian, Russian, German empires fell",
         "Veterans Day (1954) honors everyone who served  •  League of Nations formed"],
        [("Years of World War I", "1914–1918"), ("City where it started", "Sarajevo"),
         ("Time the fighting stopped", "11 a.m., Nov 11, 1918"), ("Veterans Day honors", "Everyone who served"),
         ("Flower worn to remember", "Poppy"), ("Group formed to prevent war", "League of Nations")],
    ),
    "2026-11-16": (
        "2026-11-16-world-refugees.pdf", "MONDAY  •  WORLD  •  REFUGEES", "Why people flee",
        [("Syria", "since 2011", "civil war; Turkey hosts the most Syrians"),
         ("Ukraine", "2022", "invaded; millions fled to Poland and Germany"),
         ("Sudan", "since 2023", "the world's largest displacement crisis"),
         ("Einstein", "1933", "a refugee from Nazi Germany")],
        "Refugee: fled danger and can't safely go back",
        ["1951 Refugee Convention: don't send refugees back to danger",
         "About 123 million forced from home (2024)  •  70% live in countries next door"],
        [("Year of the Refugee Convention", "1951"), ("Protection for someone fleeing", "Asylum"),
         ("Country hosting the most Syrians", "Turkey"), ("Where most refugees live", "Countries next door"),
         ("Famous scientist who was a refugee", "Albert Einstein"), ("People forced from home, 2024", "About 123 million")],
    ),
    "2026-11-17": (
        "2026-11-17-world-review.pdf", "TUESDAY  •  WORLD  •  REVIEW", "The week in one page",
        [("Berlin Wall", "1961–1989", "fell to peaceful protests, Nov 9, 1989"),
         ("Fair wages", "$7.25 since 2009", "unions; Fight for $15; Rana Plaza"),
         ("World War I", "1914–1918", "ended 11 a.m., Nov 11, 1918"),
         ("Refugees", "1951 Convention", "no sending people back to danger")],
        "One sentence a day",
        ["Day 44: Cold War  •  Day 45: workers  •  Day 46: Veterans Day  •  Day 47: refugees",
         "Say each one out loud before you start the questions"],
        [("Year the Wall fell", "1989"), ("Workers bargaining together", "A union"),
         ("City where WWI started", "Sarajevo"), ("Veterans Day date", "November 11"),
         ("Refugee Convention year", "1951"), ("Where most refugees live", "Countries next door")],
    ),
    "2026-11-18": (
        "2026-11-18-world-apartheid.pdf", "WEDNESDAY  •  WORLD  •  APARTHEID", "Mandela and a free South Africa",
        [("South Africa", "1948–early 1990s", "apartheid: laws splitting people by race"),
         ("Robben Island", "off Cape Town", "Mandela held 18 of his 27 years"),
         ("Soweto", "near Johannesburg", "1976 student protest over Afrikaans"),
         ("The world", "1980s", "boycotts of goods, teams, and money")],
        "1994: everyone votes, Mandela becomes president",
        ["Mandela left prison in 1990 without seeking revenge",
         "Truth and Reconciliation Commission (Desmond Tutu): victims told their stories"],
        [("Country of apartheid", "South Africa"), ("Years Mandela was in prison", "27"),
         ("Island prison", "Robben Island"), ("Year Mandela became president", "1994"),
         ("1976 student protest (place)", "Soweto"), ("Refusing to buy or play", "A boycott")],
    ),
    "2026-11-19": (
        "2026-11-19-world-gettysburg.pdf", "THURSDAY  •  WORLD  •  GETTYSBURG", "Of the people, by the people",
        [("Gettysburg", "Pennsylvania", "July 1863: about 50,000 casualties"),
         ("Richmond", "Virginia", "capital of the Confederacy"),
         ("The South", "11 states", "broke away to keep slavery"),
         ("Washington", "D.C.", "capital of the Union; Lincoln")],
        "November 19, 1863: about 270 words, 2 minutes",
        ["Four score and seven = 4 × 20 + 7 = 87 years, back to 1776",
         "Emancipation Proclamation 1863  •  13th Amendment ended slavery 1865"],
        [("Main cause of the Civil War", "Slavery"), ("Four score and seven years", "87"),
         ("State of Gettysburg", "Pennsylvania"), ("Date of the speech", "Nov 19, 1863"),
         ("Confederate capital", "Richmond"), ("Amendment that ended slavery", "13th")],
    ),
    "2026-11-20": (
        "2026-11-20-world-childrens-rights.pdf", "FRIDAY  •  WORLD  •  CHILDREN'S RIGHTS", "Every child, everywhere",
        [("UN", "Nov 20, 1989", "Convention on the Rights of the Child"),
         ("Pakistan", "Malala, 2012", "shot for girls' schooling; Nobel at 17"),
         ("Pakistan", "Iqbal Masih", "escaped carpet-factory labor at 10"),
         ("United States", "signed 1995", "the only UN member not to ratify")],
        "A child = anyone under 18",
        ["Rights: school, being heard, health care, safety, play, a name",
         "About 250 million children are not in school  •  March for Our Lives, 2018"],
        [("Date of the Convention", "Nov 20, 1989"), ("A child is anyone under", "18"),
         ("Malala's country", "Pakistan"), ("Age Malala won the Nobel", "17"),
         ("Only UN member not to ratify", "United States"), ("Children not in school", "About 250 million")],
    ),
    "2026-11-23": (
        "2026-11-23-world-flint.pdf", "MONDAY  •  WORLD  •  FLINT'S WATER", "A city told its water was safe",
        [("Flint", "Michigan", "switched to the Flint River in April 2014"),
         ("The reason", "save money", "an emergency manager, not the voters"),
         ("The pipes", "old, protective coat eaten", "lead leached into the water"),
         ("Dr. Hanna-Attisha", "pediatrician", "proved children's blood lead rose")],
        "2016: a state of emergency",
        ["About 100,000 people drank the water  •  no safe amount of lead for a child",
         "Environmental justice: poor communities and communities of color are hit first"],
        [("State", "Michigan"), ("Year of the switch", "2014"),
         ("Metal in the water", "Lead"), ("Who proved the harm to children", "Dr. Mona Hanna-Attisha"),
         ("People affected", "About 100,000"), ("Year of the emergency", "2016")],
    ),
    "2026-11-24": (
        "2026-11-24-world-evolution.pdf", "TUESDAY  •  WORLD  •  EVOLUTION", "Published November 24, 1859",
        [("Darwin", "England", "sailed on the Beagle, 1831–1836"),
         ("Galápagos", "Ecuador", "finches and tortoises differed by island"),
         ("Natural selection", "helpful traits", "passed on because those living things survive"),
         ("Social Darwinism", "a misuse", "used to justify racism and empire")],
        "Evidence: fossils, shared DNA, change we can watch",
        ["Humans are one branch, not the top of a ladder",
         "Evolution does not rank people and does not say survival is morally right"],
        [("Date of the book", "November 24, 1859"), ("Darwin's country", "England"),
         ("Length of the voyage", "5 years"), ("Islands he studied", "Galápagos"),
         ("The real mechanism", "Natural selection"), ("The misuse, not science", "Social Darwinism")],
    ),
}



def build(date):
    out = []
    if date in MATH:
        sheet, picture, y = MATH[date]
        drill = json.loads((GENERATED / f"{date}.json").read_text())["practice"]
        sheet.rows = [tuple(p) for p in drill["problems"]]
        guided = {int(n): hint for n, hint in drill["guided"].items()}
        path = HERE / f"{date}-{sheet.slug}.pdf"
        c = canvas.Canvas(str(path), pagesize=letter)
        c.setTitle(f"Day {sheet.day} — {sheet.title}")
        last.practice(c, sheet, picture, y, guided)
        c.showPage()
        sheets.answer_page(c, sheet)
        c.save()
        out.append(path)
    if date in WORLD:
        out.append(last.build_world(*WORLD[date]))
    return out


if __name__ == "__main__":
    for d in sys.argv[1:] or sorted(set(MATH) | set(WORLD)):
        for p in build(d):
            print(p)
