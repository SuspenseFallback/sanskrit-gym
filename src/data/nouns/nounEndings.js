// The 24 endings of each noun class, as [एकवचनम्, द्विवचनम्, बहुवचनम्], for the notes. They are
// written the way textbooks give them: each includes the last vowel of the stem (राम → राम् + एन).
// They teach the pattern; the forms themselves are written out in the data file of each class, and
// tests check that the two agree.

export const nounEndings = {
  'a-masculine': {
    prathama: ['अः', 'औ', 'आः'],
    dvitiya: ['अम्', 'औ', 'आन्'],
    tritiya: ['एन', 'आभ्याम्', 'ऐः'],
    chaturthi: ['आय', 'आभ्याम्', 'एभ्यः'],
    panchami: ['आत्', 'आभ्याम्', 'एभ्यः'],
    shashthi: ['अस्य', 'अयोः', 'आनाम्'],
    saptami: ['ए', 'अयोः', 'एषु'],
    sambodhana: ['अ', 'औ', 'आः'],
  },
  'aa-feminine': {
    prathama: ['आ', 'ए', 'आः'],
    dvitiya: ['आम्', 'ए', 'आः'],
    tritiya: ['अया', 'आभ्याम्', 'आभिः'],
    chaturthi: ['आयै', 'आभ्याम्', 'आभ्यः'],
    panchami: ['आयाः', 'आभ्याम्', 'आभ्यः'],
    shashthi: ['आयाः', 'अयोः', 'आनाम्'],
    saptami: ['आयाम्', 'अयोः', 'आसु'],
    sambodhana: ['ए', 'ए', 'आः'],
  },
  'a-neuter': {
    prathama: ['अम्', 'ए', 'आनि'],
    dvitiya: ['अम्', 'ए', 'आनि'],
    tritiya: ['एन', 'आभ्याम्', 'ऐः'],
    chaturthi: ['आय', 'आभ्याम्', 'एभ्यः'],
    panchami: ['आत्', 'आभ्याम्', 'एभ्यः'],
    shashthi: ['अस्य', 'अयोः', 'आनाम्'],
    saptami: ['ए', 'अयोः', 'एषु'],
    sambodhana: ['अ', 'ए', 'आनि'],
  },
}
