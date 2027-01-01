// आकारान्त स्त्रीलिङ्गम् — feminine nouns ending in आ, every form written out in full.
// Each row is [एकवचनम्, द्विवचनम्, बहुवचनम्]. रमा is the reference noun.
//
// These endings are not the masculine अ-stem ones: रमया, रमायै, रमायाः, रमायाम्, and the vocative
// singular रमे. रमा and छात्रा have ण in षष्ठी plural (रमाणाम्) because of their र.
// A few nouns meaning "mother" (अम्बा) have a short vocative (अम्ब) and do not belong in this list
// without writing that form out.

export const aaFeminineNouns = [
  {
    id: 'ramaa',
    stem: 'रमा',
    meaning: 'Rama (f.)',
    forms: {
      prathama: ['रमा', 'रमे', 'रमाः'],
      dvitiya: ['रमाम्', 'रमे', 'रमाः'],
      tritiya: ['रमया', 'रमाभ्याम्', 'रमाभिः'],
      chaturthi: ['रमायै', 'रमाभ्याम्', 'रमाभ्यः'],
      panchami: ['रमायाः', 'रमाभ्याम्', 'रमाभ्यः'],
      shashthi: ['रमायाः', 'रमयोः', 'रमाणाम्'],
      saptami: ['रमायाम्', 'रमयोः', 'रमासु'],
      sambodhana: ['रमे', 'रमे', 'रमाः'],
    },
    note: 'रमा takes the same endings as बालिका, but its र turns न into ण in one form: ++रमाणाम्++.',
  },
  {
    id: 'balika',
    stem: 'बालिका',
    meaning: 'girl',
    forms: {
      prathama: ['बालिका', 'बालिके', 'बालिकाः'],
      dvitiya: ['बालिकाम्', 'बालिके', 'बालिकाः'],
      tritiya: ['बालिकया', 'बालिकाभ्याम्', 'बालिकाभिः'],
      chaturthi: ['बालिकायै', 'बालिकाभ्याम्', 'बालिकाभ्यः'],
      panchami: ['बालिकायाः', 'बालिकाभ्याम्', 'बालिकाभ्यः'],
      shashthi: ['बालिकायाः', 'बालिकयोः', 'बालिकानाम्'],
      saptami: ['बालिकायाम्', 'बालिकयोः', 'बालिकासु'],
      sambodhana: ['बालिके', 'बालिके', 'बालिकाः'],
    },
    note: 'लता, माला, सीता, रमा and कन्या follow this model, but an earlier र, ऋ or ष can turn न into ण: ++रमाणाम्++.',
  },
  {
    id: 'mala',
    stem: 'माला',
    meaning: 'garland',
    forms: {
      prathama: ['माला', 'माले', 'मालाः'],
      dvitiya: ['मालाम्', 'माले', 'मालाः'],
      tritiya: ['मालया', 'मालाभ्याम्', 'मालाभिः'],
      chaturthi: ['मालायै', 'मालाभ्याम्', 'मालाभ्यः'],
      panchami: ['मालायाः', 'मालाभ्याम्', 'मालाभ्यः'],
      shashthi: ['मालायाः', 'मालयोः', 'मालानाम्'],
      saptami: ['मालायाम्', 'मालयोः', 'मालासु'],
      sambodhana: ['माले', 'माले', 'मालाः'],
    },
  },
  {
    id: 'lata',
    stem: 'लता',
    meaning: 'creeper, vine',
    forms: {
      prathama: ['लता', 'लते', 'लताः'],
      dvitiya: ['लताम्', 'लते', 'लताः'],
      tritiya: ['लतया', 'लताभ्याम्', 'लताभिः'],
      chaturthi: ['लतायै', 'लताभ्याम्', 'लताभ्यः'],
      panchami: ['लतायाः', 'लताभ्याम्', 'लताभ्यः'],
      shashthi: ['लतायाः', 'लतयोः', 'लतानाम्'],
      saptami: ['लतायाम्', 'लतयोः', 'लतासु'],
      sambodhana: ['लते', 'लते', 'लताः'],
    },
  },
  {
    id: 'chatra-f',
    stem: 'छात्रा',
    meaning: 'student (f.)',
    forms: {
      prathama: ['छात्रा', 'छात्रे', 'छात्राः'],
      dvitiya: ['छात्राम्', 'छात्रे', 'छात्राः'],
      tritiya: ['छात्रया', 'छात्राभ्याम्', 'छात्राभिः'],
      chaturthi: ['छात्रायै', 'छात्राभ्याम्', 'छात्राभ्यः'],
      panchami: ['छात्रायाः', 'छात्राभ्याम्', 'छात्राभ्यः'],
      shashthi: ['छात्रायाः', 'छात्रयोः', 'छात्राणाम्'],
      saptami: ['छात्रायाम्', 'छात्रयोः', 'छात्रासु'],
      sambodhana: ['छात्रे', 'छात्रे', 'छात्राः'],
    },
  },
  {
    id: 'kanya',
    stem: 'कन्या',
    meaning: 'girl, maiden',
    forms: {
      prathama: ['कन्या', 'कन्ये', 'कन्याः'],
      dvitiya: ['कन्याम्', 'कन्ये', 'कन्याः'],
      tritiya: ['कन्यया', 'कन्याभ्याम्', 'कन्याभिः'],
      chaturthi: ['कन्यायै', 'कन्याभ्याम्', 'कन्याभ्यः'],
      panchami: ['कन्यायाः', 'कन्याभ्याम्', 'कन्याभ्यः'],
      shashthi: ['कन्यायाः', 'कन्ययोः', 'कन्यानाम्'],
      saptami: ['कन्यायाम्', 'कन्ययोः', 'कन्यासु'],
      sambodhana: ['कन्ये', 'कन्ये', 'कन्याः'],
    },
  },
].map((noun) => ({ ...noun, gender: 'स्त्रीलिङ्गम्', type: 'आकारान्त स्त्रीलिङ्गम्' }))
