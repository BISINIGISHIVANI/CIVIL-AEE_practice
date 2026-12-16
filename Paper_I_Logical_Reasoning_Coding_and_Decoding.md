# Logical Reasoning — Coding and Decoding

[Back to the Paper I course](/?file=Paper_I_Course.md)

## Start here — What is a code?

A code changes a letter, word, or number according to a rule. **Encoding** applies the rule to the original. **Decoding** works backward from the result.

If the rule is “move each letter one place forward,” **PEN** becomes **QFO**. The letters P, E, N move to Q, F, O. To decode QFO, move each letter one place backward. Review the [alphabet position table](/?file=Paper_I_Logical_Reasoning_Alphabet_Series.md) whenever you need it.

## 1. Check a fixed shift

Suppose **RING → TKPI**. Place each original letter above the corresponding code letter.

| Original | R (18) | I (9) | N (14) | G (7) |
| --- | --- | --- | --- | --- |
| Code | T (20) | K (11) | P (16) | I (9) |
| Change | +2 | +2 | +2 | +2 |

To encode **WAX**, move W to Y, A to C, and X to Z. The result is **YCZ**. If a shift passes Z, count A as the next letter. A +2 shift sends Y to A.

## 2. Check shifts by position in the word

Suppose **TIDE → VHFH**. T to V is +2, I to H is −1, D to F is +2, and E to H is **+3**. Three letters appear to fit an alternating rule, and the fourth shows that this rule fails.

Now consider **TIDE → VHFD**. The shifts are **+2, −1, +2, −1** throughout. Applying this rule to **LAMP** gives L → N, A → Z, M → O, P → O. The code is **NZOO**. To decode, reverse the sign of each shift in the same position.

When the shifts change, compare them as a short series. Check for alternating steps or a pattern such as +1, +2, +3.

## 3. Check rearrangements

In **GATE → ETAG** and **LIME → EMIL**, both words have been reversed. **VANE** therefore becomes **ENAV**. If you see the same letters in both forms, compare reversal, alphabetic sorting, and swaps of adjacent letters against the examples.

Some rules combine rearrangement with a shift. Suppose the given examples are **SAND → FPCU** and **TILE → GNKV**. Reverse SAND to get DNAS, then move every letter forward by 2 to get FPCU. Reverse TILE to get ELIT, then shift by 2 to get GNKV. For **FORK**, reversing gives KROF and the shift gives **MTQH**. Decode MTQH by shifting back 2 to get KROF, then reversing to get FORK.

## 4. Check number and symbol codes

If **MOP → 44** and **FAN → 21**, try adding alphabet positions. MOP gives 13 + 15 + 16 = 44, and FAN gives 6 + 1 + 14 = 21. With that rule, **BOLT → 49** because 2 + 15 + 12 + 20 = 49.

For a fixed letter-to-symbol code, record known pairs. If **MOM → #@#** and **MAP → #!?**, then M is #, O is @, A is !, and P is ?. The code for **POP** is **?@?**. The two Ps take the same symbol under this rule.

## 5. Advanced — Compare words shared by coded phrases

Suppose each word has a unique code token, and the tokens can appear in any order.

| Phrase | Code tokens |
| --- | --- |
| green field wide | ko ve mi |
| green river deep | pa ko lu |
| wide river flows | lu mi ta |

The first two phrases share **green**. Their only shared code is **ko**. The first and third phrases share **wide** and **mi**, so wide is mi. Now the unused token for field in the first row is **ve**. The second and third phrases identify **river** as **lu**, leaving **pa** for deep and **ta** for flows.

Compare shared words and shared tokens before matching anything by position. If several words always appear together in the clues, their individual codes may require another clue.

The [CBSE Applied Mathematics chapter on mathematical and logical reasoning](https://cbseacademic.nic.in/web_material/Manuals/appliedmaths/chapter7_Mathematical_Logical_Reasoning.pdf#page=19) gives additional examples of letter, number, and symbol codes.

## Revise

| What the example gives you | First check |
| --- | --- |
| A word and a code of the same length | Align the letters and calculate each shift |
| The same letters in a new order | Try reversing, sorting, or swapping |
| Several letters reduced to a number | Test a simple calculation using alphabet positions |
| Fixed symbols for letters | Build a mapping and check repeated letters |
| Several phrases and unordered tokens | Find the shared words and shared codes |

Verify your rule with every supplied example. On a decoding question, undo a multi-step rule in reverse order.
