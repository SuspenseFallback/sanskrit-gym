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
  'i-masculine': {
    prathama: ['इः', 'ई', 'अयः'],
    dvitiya: ['इम्', 'ई', 'ईन्'],
    tritiya: ['इना', 'इभ्याम्', 'इभिः'],
    chaturthi: ['अये', 'इभ्याम्', 'इभ्यः'],
    panchami: ['एः', 'इभ्याम्', 'इभ्यः'],
    shashthi: ['एः', 'योः', 'ईनाम्'],
    saptami: ['औ', 'योः', 'इषु'],
    sambodhana: ['ए', 'ई', 'अयः'],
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
  'u-masculine': {
    prathama: ['उः', 'ऊ', 'अवः'],
    dvitiya: ['उम्', 'ऊ', 'ऊन्'],
    tritiya: ['उना', 'उभ्याम्', 'उभिः'],
    chaturthi: ['अवे', 'उभ्याम्', 'उभ्यः'],
    panchami: ['ओः', 'उभ्याम्', 'उभ्यः'],
    shashthi: ['ओः', 'वोः', 'ऊनाम्'],
    saptami: ['औ', 'वोः', 'उषु'],
    sambodhana: ['ओ', 'ऊ', 'अवः'],
  },
  'ii-feminine': {
    prathama: ['ई', 'यौ', 'यः'],
    dvitiya: ['ईम्', 'यौ', 'ईः'],
    tritiya: ['या', 'ईभ्याम्', 'ईभिः'],
    chaturthi: ['यै', 'ईभ्याम्', 'ईभ्यः'],
    panchami: ['याः', 'ईभ्याम्', 'ईभ्यः'],
    shashthi: ['याः', 'योः', 'ईनाम्'],
    saptami: ['याम्', 'योः', 'ईषु'],
    sambodhana: ['इ', 'यौ', 'यः'],
  },
  'i-feminine': {
    prathama: ['इः', 'ई', 'अयः'],
    dvitiya: ['इम्', 'ई', 'ईः'],
    tritiya: ['या', 'इभ्याम्', 'इभिः'],
    chaturthi: ['यै', 'इभ्याम्', 'इभ्यः'],
    panchami: ['याः', 'इभ्याम्', 'इभ्यः'],
    shashthi: ['याः', 'योः', 'ईनाम्'],
    saptami: ['याम्', 'योः', 'इषु'],
    sambodhana: ['ए', 'ई', 'अयः'],
  },
  'u-neuter': {
    prathama: ['उ', 'उनी', 'ऊनि'],
    dvitiya: ['उ', 'उनी', 'ऊनि'],
    tritiya: ['उना', 'उभ्याम्', 'उभिः'],
    chaturthi: ['उने', 'उभ्याम्', 'उभ्यः'],
    panchami: ['उनः', 'उभ्याम्', 'उभ्यः'],
    shashthi: ['उनः', 'उनोः', 'ऊनाम्'],
    saptami: ['उनि', 'उनोः', 'उषु'],
    sambodhana: ['उ', 'उनी', 'ऊनि'],
  },
}

// The second ending, where a class has two equally correct ones (मत्यै / मतये).
export const alternativeNounEndings = {
  'i-feminine': {
    chaturthi: ['अये', null, null],
    panchami: ['एः', null, null],
    shashthi: ['एः', null, null],
    saptami: ['औ', null, null],
  },
  'u-neuter': {
    sambodhana: ['ओ', null, null],
  },
}
