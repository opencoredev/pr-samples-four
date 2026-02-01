// https://code.example.com/ref
for (;;) {
  if (condition) continue

  // breaking comment
  ;(possibleArray || []).sort()
}

lbl: for (;;) {
  if (condition) continue lbl

  // breaking comment
  ;(possibleArray || []).sort()
}

for (;;) {
  break // comment
  ;
  continue // comment
  ;
}

for (;;) {
  break
  // comment
  ;
  continue
  // comment
  ;
}

for (;;) {
  break /* comment */
  ;
  continue /* comment */
  ;
}

for (;;) {
  break
  /* comment */
  ;
  continue
  /* comment */
  ;
}
