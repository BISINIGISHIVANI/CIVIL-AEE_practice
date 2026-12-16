# Logical Reasoning — Syllogisms

[Back to the Paper I course](/?file=Paper_I_Course.md)

## Start here — What does a conclusion have to prove?

A syllogism gives you statements about groups and asks what **must** be true. The given statements are the **premises**. Treat them as true for that question. A **conclusion** follows when every arrangement that satisfies the premises also satisfies the conclusion. An arrangement where all the premises hold and the conclusion fails is called a **counterexample**.

For example, suppose all surveyors are technicians and all technicians have ID cards. A surveyor belongs to the technician group, so the ID card rule applies to that person too. **All surveyors have ID cards** follows. Someone with an ID card could have a different job, so the reverse claim requires more information.

## 1. Translate the four statement types

Use two overlapping circles labelled A and B. Shading means a region is empty. An **X** marks at least one member.

| Statement | What it says | What to mark |
| --- | --- | --- |
| All A are B | Every member of A belongs to B | Shade the part of A outside B |
| No A are B | A and B share zero members | Shade the overlap of A and B |
| Some A are B | At least one member belongs to both A and B | Mark X in the overlap |
| Some A are not B | At least one member of A is outside B | Mark X in the part of A outside B |

In this lesson, **some** means **at least one**. It can include every member of the group. We use the standard Venn convention that **all** and **no** constrain membership and leave existence open. A **some** premise or an explicit existence premise establishes a member. Follow any different convention stated in a question. [Categorical Logic, UC Berkeley course text](https://veridicaldatasciencebook.stat.berkeley.edu/~stark/SticiGui/Text/categoricalLogic.htm)

## 2. Check direction before combining statements

**No A are B** reverses to **No B are A** because both describe the same empty overlap. **Some A are B** reverses to **Some B are A** because the same member belongs to both groups.

For **All A are B**, draw A inside B. B may contain other members, so the reverse is undecided. For **Some A are not B**, the member is in A outside B. That gives no information about B outside A.

**Worked example.** All compasses are tools. Some tools are red. Does it follow that some compasses are red?

1. Place the compass group inside the tool group.
2. The red tool could be a hammer. Imagine one red hammer and one blue compass.
3. Both premises hold in that arrangement, and the proposed conclusion fails. **Some compasses are red** is possible, but the premises leave it undecided.

Watch the direction of **only**. “Only inspectors can sign” means **all people who can sign are inspectors**. It leaves open whether every inspector can sign. Similarly, “Only A are B” places B inside A.

## 3. Carry a known member through the chain

When a premise gives you **some**, follow one known member through the other rules.

**Worked example.** Some trainees are surveyors. All surveyors are field staff. No field staff are visitors.

1. Mark one member who is both a trainee and a surveyor.
2. Every surveyor belongs to field staff, so this same member belongs to field staff.
3. Field staff and visitors have no shared members, so this trainee is outside the visitor group.

**Some trainees are field staff** and **some trainees are not visitors** both follow. The rule about visitors applies to surveyors and field staff. Other trainees could still be visitors, so **no trainees are visitors** is undecided.

Two **some** statements can refer to different members. Suppose some technicians are runners and some technicians are musicians. One technician could be a runner and another a musician. Without a clue tying the two members together, an overlap between runners and musicians remains possible and unproven.

## 4. Use a three-circle Venn diagram for harder combinations

1. Draw overlapping circles for all three groups.
2. Shade the empty regions required by the **all** and **no** statements before adding any X marks.
3. Add each X in a region allowed by its **some** statement. When an X could be on either side of the third group's boundary, mark it across that boundary until another clue settles its position.
4. Test the conclusion against the diagram. For a **some** conclusion, a known member must be in the required region. For a **no** conclusion, the relevant overlap must be empty.

**Worked example.** No audits are estimates. Some engineering records are audits. Must some engineering records be outside the estimate group?

Draw circles for records, audits, and estimates. Shade every part of the audit–estimate overlap. The second premise puts an X in the record–audit overlap. The part of that overlap inside estimates is already shaded, so the X must be outside estimates. **Some engineering records are not estimates** follows. [Three-circle Venn method, Fundamental Methods of Logic](https://human.libretexts.org/Bookshelves/Philosophy/Logic_and_Reasoning/Fundamental_Methods_of_Logic_(Knachel)/03%3A_Deductive_Logic_I_-_Aristotelian_Logic/3.06%3A_Categorical_Syllogisms)

## 5. Distinguish possibility and certainty

**Must follow** means every valid arrangement works. **Could be true** means one valid arrangement works. **Cannot be true** means every arrangement with the proposed claim violates a premise.

**Worked example.** All bridges are structures. No structures are vehicles.

- **No bridges are vehicles** must follow. Bridges belong inside the structures group, which has no overlap with vehicles.
- **Some structures are bridges** could be true. A single existing bridge would satisfy both premises. A world with no bridges also satisfies the premises, so this statement is undecided under the Venn convention used here.
- **Some bridges are vehicles** cannot be true. Any member in that proposed overlap would be both a structure and a vehicle.

If a question offers an **either I or II** answer, check whether the two conclusions directly contradict each other. **No A are B** and **Some A are B** exhaust both possibilities for their overlap. **All A are B** and **Some A are not B** exhaust both possibilities for A outside B. Keep the subject and predicate identical when checking a pair. Then apply the exact wording of the question, including whether either conclusion already follows on its own.

## Revise before moving on

| Cue | What to remember |
| --- | --- |
| **All A are B** | Put A inside B. The wording runs from A to B. |
| **No A are B** | Empty overlap. The statement reverses. |
| **Some A are B** | At least one shared member. The statement reverses. |
| **Some A are not B** | At least one A outside B. Keep the direction. |
| **Only A are B** | Put B inside A. |
| Two partial overlaps | The two known members can be different. |
| Three circles | Shade the impossible regions first, then place the known members. |
| Unsure whether it follows | Try to build one counterexample that obeys every premise. |
