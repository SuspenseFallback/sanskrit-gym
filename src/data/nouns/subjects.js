// Sentence subjects in the nominative (प्रथमा विभक्तिः).
//
// `category` controls which verbs a subject is paired with (see `subjects` on each verb):
//   person   — people (and personal pronouns)
//   deity    — देवः
//   animal   — गजः, अश्वः
//   object   — things that can fall (फलम्, पुष्पम्, माला …)
//   building — गृहम् (only "stands")
//   plant, place — kept as noun data, but no verb in the current set pairs sensibly with them.

// Personal pronouns. Each carries the पुरुष and वचन that the verb must agree with.
// The feminine dual ते is left out: it is spelled the same as the masculine plural ते, so the
// same prompt would need two different answers.
export const pronounSubjects = [
  { form: 'सः', person: 'prathama', number: 'singular', gender: 'पुंलिङ्गम्' },
  { form: 'तौ', person: 'prathama', number: 'dual', gender: 'पुंलिङ्गम्' },
  { form: 'ते', person: 'prathama', number: 'plural', gender: 'पुंलिङ्गम्' },
  { form: 'सा', person: 'prathama', number: 'singular', gender: 'स्त्रीलिङ्गम्' },
  { form: 'ताः', person: 'prathama', number: 'plural', gender: 'स्त्रीलिङ्गम्' },
  { form: 'त्वम्', person: 'madhyama', number: 'singular' },
  { form: 'युवाम्', person: 'madhyama', number: 'dual' },
  { form: 'यूयम्', person: 'madhyama', number: 'plural' },
  { form: 'अहम्', person: 'uttama', number: 'singular' },
  { form: 'आवाम्', person: 'uttama', number: 'dual' },
  { form: 'वयम्', person: 'uttama', number: 'plural' },
].map((pronoun) => ({ ...pronoun, category: 'person' }))

// Nouns are always third person (प्रथमपुरुषः). Proper names are given in the singular only.
// Nominative endings: अकारान्त पुंलिङ्ग -ः/-ौ/-ाः, आकारान्त स्त्रीलिङ्ग -ा/-े/-ाः,
// अकारान्त नपुंसकलिङ्ग -म्/-े/-ानि (-आणि after र्/ऋ/ष् by णत्वम्).
export const nounSubjects = [
  // पुंलिङ्गम्
  { stem: 'राम', meaning: 'Rama', gender: 'पुंलिङ्गम्', category: 'person', forms: { singular: 'रामः' } },
  { stem: 'बालक', meaning: 'boy', gender: 'पुंलिङ्गम्', category: 'person', forms: { singular: 'बालकः', dual: 'बालकौ', plural: 'बालकाः' } },
  { stem: 'शिक्षक', meaning: 'teacher', gender: 'पुंलिङ्गम्', category: 'person', forms: { singular: 'शिक्षकः', dual: 'शिक्षकौ', plural: 'शिक्षकाः' } },
  { stem: 'छात्र', meaning: 'student', gender: 'पुंलिङ्गम्', category: 'person', forms: { singular: 'छात्रः', dual: 'छात्रौ', plural: 'छात्राः' } },
  { stem: 'कृषक', meaning: 'farmer', gender: 'पुंलिङ्गम्', category: 'person', forms: { singular: 'कृषकः', dual: 'कृषकौ', plural: 'कृषकाः' } },
  { stem: 'देव', meaning: 'god', gender: 'पुंलिङ्गम्', category: 'deity', forms: { singular: 'देवः', dual: 'देवौ', plural: 'देवाः' } },
  { stem: 'गज', meaning: 'elephant', gender: 'पुंलिङ्गम्', category: 'animal', forms: { singular: 'गजः', dual: 'गजौ', plural: 'गजाः' } },
  { stem: 'अश्व', meaning: 'horse', gender: 'पुंलिङ्गम्', category: 'animal', forms: { singular: 'अश्वः', dual: 'अश्वौ', plural: 'अश्वाः' } },

  // स्त्रीलिङ्गम्
  { stem: 'सीता', meaning: 'Sita', gender: 'स्त्रीलिङ्गम्', category: 'person', forms: { singular: 'सीता' } },
  { stem: 'रमा', meaning: 'Rama (f.)', gender: 'स्त्रीलिङ्गम्', category: 'person', forms: { singular: 'रमा' } },
  { stem: 'बालिका', meaning: 'girl', gender: 'स्त्रीलिङ्गम्', category: 'person', forms: { singular: 'बालिका', dual: 'बालिके', plural: 'बालिकाः' } },
  { stem: 'शिक्षिका', meaning: 'teacher (f.)', gender: 'स्त्रीलिङ्गम्', category: 'person', forms: { singular: 'शिक्षिका', dual: 'शिक्षिके', plural: 'शिक्षिकाः' } },
  { stem: 'छात्रा', meaning: 'student (f.)', gender: 'स्त्रीलिङ्गम्', category: 'person', forms: { singular: 'छात्रा', dual: 'छात्रे', plural: 'छात्राः' } },
  { stem: 'कन्या', meaning: 'girl, maiden', gender: 'स्त्रीलिङ्गम्', category: 'person', forms: { singular: 'कन्या', dual: 'कन्ये', plural: 'कन्याः' } },
  { stem: 'माला', meaning: 'garland', gender: 'स्त्रीलिङ्गम्', category: 'object', forms: { singular: 'माला', dual: 'माले', plural: 'मालाः' } },
  { stem: 'लता', meaning: 'creeper, vine', gender: 'स्त्रीलिङ्गम्', category: 'plant', forms: { singular: 'लता', dual: 'लते', plural: 'लताः' } },

  // नपुंसकलिङ्गम्
  { stem: 'फल', meaning: 'fruit', gender: 'नपुंसकलिङ्गम्', category: 'object', forms: { singular: 'फलम्', dual: 'फले', plural: 'फलानि' } },
  { stem: 'पुस्तक', meaning: 'book', gender: 'नपुंसकलिङ्गम्', category: 'object', forms: { singular: 'पुस्तकम्', dual: 'पुस्तके', plural: 'पुस्तकानि' } },
  { stem: 'पुष्प', meaning: 'flower', gender: 'नपुंसकलिङ्गम्', category: 'object', forms: { singular: 'पुष्पम्', dual: 'पुष्पे', plural: 'पुष्पाणि' } },
  { stem: 'पत्र', meaning: 'leaf', gender: 'नपुंसकलिङ्गम्', category: 'object', forms: { singular: 'पत्रम्', dual: 'पत्रे', plural: 'पत्राणि' } },
  // जलम् is a mass noun; only the singular is used as a subject.
  { stem: 'जल', meaning: 'water', gender: 'नपुंसकलिङ्गम्', category: 'object', forms: { singular: 'जलम्' } },
  { stem: 'गृह', meaning: 'house', gender: 'नपुंसकलिङ्गम्', category: 'building', forms: { singular: 'गृहम्', dual: 'गृहे', plural: 'गृहाणि' } },
  { stem: 'वन', meaning: 'forest', gender: 'नपुंसकलिङ्गम्', category: 'place', forms: { singular: 'वनम्', dual: 'वने', plural: 'वनानि' } },
]
