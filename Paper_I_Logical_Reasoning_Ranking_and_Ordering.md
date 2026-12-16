# Logical Reasoning — Ranking and Ordering

[Back to the Paper I course](/?file=Paper_I_Course.md)

## Start here — Read rank from the stated end

Rank is a numbered position. The first person from an end has rank 1 from that end. In a straight row of five, the person in position 2 from the left is in position 4 from the right.

Each position normally holds one person in these questions. If the question gives tied scores or a tie-breaking rule, apply the rules in that question.

## 1. Find the size of a row or convert a rank

**Example** — Nisha is 9th from the left and 14th from the right. How many people are in the row?

There are **8 people on her left**, **13 on her right**, and Nisha herself. The total is **8 + 1 + 13 = 22**. Adding her ranks counts Nisha twice, so subtract one. [GeeksforGeeks ranking and order reference](https://www.geeksforgeeks.org/aptitude/ranking-order/)

| What you know | What to calculate |
| --- | --- |
| Both ranks of the same person | Total = left rank + right rank − 1 |
| Total and left rank | Right rank = total − left rank + 1 |
| Total and right rank | Left rank = total − right rank + 1 |

For example, in a class of 36, a student ranked 11th from the top ranks **36 − 11 + 1 = 26th from the bottom**.

## 2. Count the people between two positions

Convert both ranks to the **same end**. Subtract the smaller position from the larger and then subtract one to exclude the endpoints from the count.

**Example** — In a row of 31, Bala is 7th from the left and Anu is 11th from the right. Anu is 31 − 11 + 1 = **21st from the left**. There are **21 − 7 − 1 = 13 people between them**. You can check by counting positions 8 through 20.

## 3. Track positions when two people swap

Mark the positions and exchange the names. The positions still have the same ranks.

**Example** — Kiran is 8th from the left and Divya is 12th from the right. After they swap, Kiran is 17th from the left. Find the row size and Divya’s new rank from the right.

1. Kiran stands in Divya’s old position after the swap. That position is 17th from the left and 12th from the right.
2. The row size is 17 + 12 − 1 = **28**.
3. Divya moves to Kiran’s old position, 8th from the left. Her new right rank is 28 − 8 + 1 = **21st**.

## 4. Advanced — Check both possible orders

**Example** — A is 9th from the left, B is 8th from the right, and there are 3 people between them. The question gives no clue about who is farther left. What row sizes are possible?

Three people between them means their positions differ by **4**. Since A is in position 9 from the left, B can be in position **5** or **13** from the left. Combine each possible left rank for B with B’s right rank of 8.

| B’s position from the left | Total | Check |
| --- | --- | --- |
| 5th | 5 + 8 − 1 = **12** | A is 9th, with positions 6, 7, and 8 between |
| 13th | 13 + 8 − 1 = **20** | A is 9th, with positions 10, 11, and 12 between |

Both **12 and 20** fit the clues. Discard any proposed total that is too small to contain a known position, or any position below 1.

## 5. Advanced — Turn comparisons into a chain

**Example** — Four people finished a race. Nila finished ahead of Tara. Tara finished ahead of Hari. Om finished ahead of Tara and behind Nila. Find the finishing order.

Arrows point from an earlier finish to a later finish. The first two clues give **Nila → Tara → Hari**. The last clue places Om between Nila and Tara. The order is **Nila → Om → Tara → Hari**.

If two people could switch places and every clue would still hold, their relative order is undetermined. For example, if the last clue only says Om finished ahead of Tara, either Om or Nila could finish first.

## Revise

| Question type | What to write down |
| --- | --- |
| Total from opposite ends | Two ranks for the same person, then subtract one |
| People between two positions | Convert both positions to one end, then subtract the ranks and one |
| Interchange | Write the old and new names at each fixed position |
| Unknown total and opposite-end ranks | Try both possible orders and check each against all the clues |
| Earlier, taller, or higher than | Make a chain with a consistent arrow direction and check any unresolved pairs |

Before choosing an answer, confirm whether the question asks for a rank, a total, or the number strictly between two positions.
