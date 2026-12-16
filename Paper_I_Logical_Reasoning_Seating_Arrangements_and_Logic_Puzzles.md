# Logical Reasoning — Seating Arrangements and Logic Puzzles

[Back to the Paper I course](/?file=Paper_I_Course.md)

## Start here — Turn each clue into a position rule

An arrangement puzzle gives you people or objects, available places, and clues about who can go where. Draw the places first. For a row, number the seats left to right on the page. For a circle, number them clockwise. Mark each person's facing direction when the question gives one.

| Clue | How to use it |
| --- | --- |
| A is at the right end | Fix A in the last seat on the right, if the clue uses page directions |
| A is immediately to the right of B | Move one seat from B toward B's right |
| A is third to the right of B | Move three seats from B toward B's right. Two seats lie between them in the row. |
| A is to the right of B | A can be anywhere on B's right side |
| Exactly two people sit between A and B | Their seat numbers in a row differ by three |
| A is next to B | A sits immediately on either side of B |
| A and B are not neighbours | Cross out adjacent placements |

In “A sits to the left of B,” use **B's** left. If the rule describes an absolute position, such as “third seat from the left end,” use the row's given reference. Place fixed clues first, combine close neighbours into blocks, and use negative clues to eliminate placements. [Seating Arrangements, ICAI study material](https://resource.cdn.icai.org/81986bos66111-cp11.pdf)

## 1. Linear row — Start with fixed seats

**Worked example.** Six people, A to F, sit in a row facing north. Draw north at the top of the page.

- F sits at the right end.
- C sits third to the right of A.
- D sits immediately to the left of C.
- B sits somewhere to the left of E.
- E is not next to F.

F goes in seat 6. C must be three places after A, so the only possible pairs of seats for A and C are **1 and 4** or **2 and 5**.

| A and C | D | Remaining seats for B and E | Result |
| --- | --- | --- | --- |
| 1 and 4 | 3 | B in 2, E in 5 | E would sit next to F |
| 2 and 5 | 4 | B in 1, E in 3 | All clues hold |

The row is **B, A, E, D, C, F** from left to right. **E** is two seats to the left of C.

## 2. Parallel rows — Track both viewpoints

Draw the two rows as aligned columns. People opposite one another share a column. In a top row facing south, a person's left points to the right of the page. In a bottom row facing north, a person's left points to the left of the page.

**Worked example.** A, B, and C sit in the top row facing south. D, E, and F sit in the bottom row facing north. B is in the middle. C is immediately to B's left. D sits opposite A. F is immediately to D's right.

1. B is in column 2. From B's viewpoint, left is toward column 3, so C goes in column 3. A goes in column 1.
2. D sits opposite A, so D goes in the bottom seat of column 1.
3. D faces north, so D's right is toward column 2, where F sits. E takes column 3.

| Facing | Column 1 | Column 2 | Column 3 |
| --- | --- | --- | --- |
| Top row faces south | A | B | C |
| Bottom row faces north | D | F | E |

**E** sits opposite C. The same page direction means left for B and right for D.

## 3. Circular row — Anchor one person and count seats

With equally spaced seats and only relative clues, place one person at the top to avoid drawing rotations of the same arrangement. If a clue fixes a compass direction or a labelled seat, use that as the anchor. Number the seats clockwise and wrap from the last seat to seat 1.

| The reference person faces | Their left | Their right |
| --- | --- | --- |
| The centre | Clockwise | Anticlockwise |
| Away from the centre | Anticlockwise | Clockwise |

Imagine the person at the top of the circle. Facing inward means looking down the page, so their left points toward the page's right side, which is clockwise from the top. For an even number of equally spaced seats, the opposite seat is half the circle away. For six seats, move three places.

**Worked example.** Six people, A to F, sit in a circle. A and B face the centre. E faces outwards. B is immediately to the left of A. E is opposite B. D is immediately to the right of E. C is second to the left of B.

1. Put A in seat 1. A faces inward, so B is one seat clockwise, in seat 2.
2. E is opposite B, so E is in seat 5.
3. From outward-facing E, right is clockwise. Put D in seat 6.
4. From inward-facing B, left is clockwise. Two steps from seat 2 place C in seat 4.
5. Seat 3 is free, so F sits there.

The clockwise order is **A, B, F, C, E, D**. **C** sits opposite A. Count from the reference person's seat and check their facing direction at each step.

## 4. Branch when several placements are possible

Work only as far as the question requires. To show an option **could be true**, build one valid arrangement that contains it. To show it **must be true**, verify it in every valid branch or rule out every alternative. A single counterexample defeats a **must** claim. Extra clues introduced by “if” apply to that question. [Ordering and conditional questions, LSAC published analytical reasoning examples](https://www.lsac.org/sites/default/files/media/Disclosure-2024.pdf#page=6)

**Worked example.** Four people occupy seats 1 to 4. B is in seat 2, A sits somewhere to the left of C, and D is forbidden from seat 4.

| D's seat | Valid row from left to right |
| --- | --- |
| 1 | D, B, A, C |
| 3 | A, B, D, C |

Those exhaust D's available seats. **C must be in seat 4.** **A could be in seat 1.** If a question adds “D sits immediately to the right of B,” only the second row remains and A is fixed in seat 1.

## 5. Combine order and categories with a grid

When each person has a unique day, topic, or other attribute, place the confirmed matches in a grid. Every match removes that value from the other rows in its category. Apply order clues to the slots and exclusion clues to the matching grid.

**Worked example.** Anu, Bala, Chitra, and Deepa each give one presentation, on different days from Monday through Thursday. The topics are soil, roads, water, and surveying, one per person.

- Deepa presents on Thursday.
- Anu presents one day before the water presentation.
- Bala presents after Chitra.
- Chitra presents soil.
- Roads is on Wednesday.

1. Anu cannot present on Thursday because there is no following day. Tuesday would put water on Wednesday, which is already roads.
2. If Anu presents Monday, water is on Tuesday. Chitra's soil presentation cannot be Tuesday or Wednesday, and Thursday is Deepa's. Monday is already Anu's. This branch fails.
3. Anu therefore presents Wednesday on roads, with water on Thursday. Deepa presents water. Since Chitra is before Bala, their remaining seats are Monday and Tuesday respectively. Bala takes the remaining topic.

| Day | Person | Topic |
| --- | --- | --- |
| Monday | Chitra | Soil |
| Tuesday | Bala | Surveying |
| Wednesday | Anu | Roads |
| Thursday | Deepa | Water |

## Revise before moving on

| Cue | What to remember |
| --- | --- |
| Exact seat, end, middle, or opposite | Put the fixed clue on your sketch first. |
| Immediately or next to | One move from the reference seat. |
| Third to the right | Three moves from the reference seat. |
| Mixed facing | Use the perspective of the person named after “of.” |
| Circle facing the centre | Left is clockwise and right is anticlockwise. Reverse for outward facing. |
| Two or more placements survive | Keep the valid branches until the question gives a reason to eliminate one. |
| Several unique categories | Make a grid and cross out each confirmed value elsewhere in its category. |

Before choosing an option, check whether the question asks for a possibility, a certainty, or an impossibility. Check the proposed arrangement against every clue it uses.
