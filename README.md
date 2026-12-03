# Seven Days, Five Minutes: Mon 10:30

make.fun entry for **Seven-Day Desk-Break Plan**
(`u-kiencx-seven-day-desk-break-plan-ca8b5309`).

`main.ts` (Node 22, stdlib only) writes a day-by-day seven-day
desk-break plan — one routine per day, five minutes or less, no
equipment — to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR`).

Every day names an exact clock time and a named workday moment
(Mon 10:30 inbox cleared, Tue 11:00 before lunch, Wed 15:00 slump
hour, Thu 10:30, Fri 14:00 final push, Sat 09:00 no-desk day,
Sun 20:00 screens off), with exact moves, hold/repeat counts, and
a minute total of 5 or less. Stretches, eye rest, posture work and
a breathing reset are spread across the week, and the plan closes
with a safety guard: stop if anything hurts — a stretch should
feel easy, never sharp.

Run: `node main.ts` (or `node --experimental-strip-types main.ts`
on Node 22.6–22.17). The program validates the text (1–1000
characters, 7 day lines Mon–Sun, each with a clock time and a
minute total ≤ 5, plus a coverage audit for eyes, posture,
shoulders, back and breathing) before writing, exits non-zero on
any failure, and reads the file back to verify it byte for byte.

SPDX-License-Identifier: MIT
