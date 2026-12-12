// Example sentences for the लट् लकार notes.
//
// Examples never spell out the verb form. They give the subject, the root and the subject's
// पुरुष/वचन, and the verb is looked up in the verified paradigms (see utils/notesExamples.js),
// so every displayed sentence uses the same forms as the practice questions.
// Words are written separately without sandhi (अहम् पठामि, not अहं पठामि), as in the practice.

export const introExamples = [
  { subject: 'सः', person: 'prathama', number: 'singular', dhatu: 'पठ्', english: 'He reads. / He is reading.' },
  { subject: 'छात्रः', middle: 'प्रतिदिनम्', person: 'prathama', number: 'singular', dhatu: 'पठ्', english: 'The student reads every day.' },
  { subject: 'गजाः', middle: 'जलम्', person: 'prathama', number: 'plural', dhatu: 'पा', english: 'Elephants drink water.' },
]

export const personExamples = [
  { subject: 'सः', person: 'prathama', number: 'singular', dhatu: 'पठ्', english: 'He reads.' },
  { subject: 'त्वम्', person: 'madhyama', number: 'singular', dhatu: 'पठ्', english: 'You read.' },
  { subject: 'अहम्', person: 'uttama', number: 'singular', dhatu: 'पठ्', english: 'I read.' },
]

export const pronounsByPerson = {
  prathama: { pronouns: ['सः', 'तौ', 'ते'], others: 'सा, ताः, and every noun (रामः, बालिका, फलम् …)' },
  madhyama: { pronouns: ['त्वम्', 'युवाम्', 'यूयम्'] },
  uttama: { pronouns: ['अहम्', 'आवाम्', 'वयम्'] },
}

export const numberExamples = [
  { subject: 'बालकः', person: 'prathama', number: 'singular', dhatu: 'पठ्', english: 'The boy reads.' },
  { subject: 'बालकौ', person: 'prathama', number: 'dual', dhatu: 'पठ्', english: 'The two boys read.' },
  { subject: 'बालकाः', person: 'prathama', number: 'plural', dhatu: 'पठ्', english: 'The boys (three or more) read.' },
]

export const dualPronounExamples = [
  { subject: 'युवाम्', person: 'madhyama', number: 'dual', dhatu: 'क्रीड्', english: 'You two play.' },
  { subject: 'आवाम्', person: 'uttama', number: 'dual', dhatu: 'गम्', english: 'We two go.' },
  { subject: 'रामः सीता च', person: 'prathama', number: 'dual', dhatu: 'गम्', english: 'Rama and Sita go. (two people, so dual)' },
]

export const agreementExamples = [
  { subject: 'रामः', person: 'prathama', number: 'singular', dhatu: 'पठ्', english: 'Rama reads.' },
  { subject: 'रामौ', person: 'prathama', number: 'dual', dhatu: 'पठ्', english: 'Two Ramas read.' },
  { subject: 'रामाः', person: 'prathama', number: 'plural', dhatu: 'पठ्', english: 'Ramas (three or more) read.' },
]

export const genderExamples = [
  { subject: 'सीता', person: 'prathama', number: 'singular', dhatu: 'लिख्', english: 'Sita writes.', gender: 'स्त्रीलिङ्गम्' },
  { subject: 'बालिके', person: 'prathama', number: 'dual', dhatu: 'लिख्', english: 'Two girls write.', gender: 'स्त्रीलिङ्गम्' },
  { subject: 'फलानि', person: 'prathama', number: 'plural', dhatu: 'पत्', english: 'Fruits fall.', gender: 'नपुंसकलिङ्गम्' },
]

// Same number, three genders: the verb does not change with gender.
export const sameVerbAcrossGenders = [
  { subject: 'बालकौ', person: 'prathama', number: 'dual', dhatu: 'पत्', english: 'Two boys fall.', gender: 'पुंलिङ्गम्' },
  { subject: 'बालिके', person: 'prathama', number: 'dual', dhatu: 'पत्', english: 'Two girls fall.', gender: 'स्त्रीलिङ्गम्' },
  { subject: 'फले', person: 'prathama', number: 'dual', dhatu: 'पत्', english: 'Two fruits fall.', gender: 'नपुंसकलिङ्गम्' },
]

// Nominative (प्रथमा विभक्तिः) endings of the noun types used in practice.
export const nominativeEndingRows = [
  { type: 'अकारान्त पुंलिङ्गम्', example: 'बालक', forms: ['बालकः', 'बालकौ', 'बालकाः'], endings: ['-अः', '-औ', '-आः'] },
  { type: 'आकारान्त स्त्रीलिङ्गम्', example: 'बालिका', forms: ['बालिका', 'बालिके', 'बालिकाः'], endings: ['-आ', '-ए', '-आः'] },
  { type: 'अकारान्त नपुंसकलिङ्गम्', example: 'फल', forms: ['फलम्', 'फले', 'फलानि'], endings: ['-अम्', '-ए', '-आनि'] },
]

export const workedExamples = [
  {
    subject: 'बालिके', dhatu: 'क्रीड्', person: 'prathama', number: 'dual', english: 'Two girls play.',
    steps: [
      'The subject is बालिके.',
      'बालिके is a noun, and every noun is प्रथमपुरुषः.',
      'बालिका is a feminine आ-noun; its ending -ए marks the dual: द्विवचनम्.',
      'The root is क्रीड्; its stem is क्रीड.',
      'प्रथमपुरुषः द्विवचनम् takes -तः.',
    ],
  },
  {
    subject: 'यूयम्', dhatu: 'दृश्', person: 'madhyama', number: 'plural', english: 'You (all) see.',
    steps: [
      'The subject is यूयम्.',
      'यूयम् means "you (three or more)": मध्यमपुरुषः.',
      'It refers to three or more people: बहुवचनम्.',
      'The root is दृश्, which uses the special stem पश्य.',
      'मध्यमपुरुषः बहुवचनम् takes -थ.',
    ],
  },
  {
    subject: 'वयम्', dhatu: 'कृ', person: 'uttama', number: 'plural', english: 'We do.',
    steps: [
      'The subject is वयम्.',
      'वयम् means "we": उत्तमपुरुषः.',
      'It refers to three or more people: बहुवचनम्.',
      'The root is कृ, which is irregular — check its table.',
      'उत्तमपुरुषः बहुवचनम् takes -मः; कृ uses the stem कुरु, which drops its उ before म.',
    ],
  },
  {
    subject: 'फलानि', dhatu: 'पत्', person: 'prathama', number: 'plural', english: 'Fruits fall.',
    steps: [
      'The subject is फलानि.',
      'फलानि is a noun: प्रथमपुरुषः.',
      'फल is a neuter अ-noun; its ending -आनि marks the plural: बहुवचनम्.',
      'The root is पत्; its stem is पत.',
      'प्रथमपुरुषः बहुवचनम् takes -अन्ति.',
    ],
  },
]

// Each mistake shows a wrong sentence and the corrected one (computed from the verb data).
export const commonMistakes = [
  {
    id: 'persons',
    title: 'Confusing Sanskrit and English persons',
    explanation: 'प्रथमपुरुषः means third person ("he", "she", "it", "they"), not "I". "I" is उत्तमपुरुषः.',
    examples: [
      { wrong: 'पठति', subject: 'अहम्', person: 'uttama', number: 'singular', dhatu: 'पठ्', english: 'I read.' },
      { wrong: 'पठामि', subject: 'सः', person: 'prathama', number: 'singular', dhatu: 'पठ्', english: 'He reads.' },
    ],
  },
  {
    id: 'dual',
    title: 'Forgetting the dual',
    explanation: 'English says "two boys read" with a plural verb. Sanskrit uses the dual for exactly two.',
    examples: [
      { wrong: 'पठन्ति', subject: 'बालकौ', person: 'prathama', number: 'dual', dhatu: 'पठ्', english: 'The two boys read.' },
      { wrong: 'गच्छन्ति', subject: 'रामः सीता च', person: 'prathama', number: 'dual', dhatu: 'गम्', english: 'Rama and Sita go.' },
    ],
  },
  {
    id: 'number',
    title: 'Using a singular verb with a plural subject',
    explanation: 'Look at the subject\'s ending. The ending -आः in छात्राः and बालिकाः marks the plural; छात्रः, with a short अ, is singular.',
    examples: [
      { wrong: 'पठति', subject: 'छात्राः', person: 'prathama', number: 'plural', dhatu: 'पठ्', english: 'The students read.' },
      { wrong: 'लिखति', subject: 'बालिकाः', person: 'prathama', number: 'plural', dhatu: 'लिख्', english: 'The girls write.' },
    ],
  },
  {
    id: 'endings',
    title: 'Confusing similar-looking endings',
    explanation: '-तः (two of them), -थः (you two) and -थ (you all) differ by one letter or one visarga. The उत्तमपुरुष endings also need the long आ.',
    examples: [
      { wrong: 'पठतः', subject: 'युवाम्', person: 'madhyama', number: 'dual', dhatu: 'पठ्', english: 'You two read.' },
      { wrong: 'पठथः', subject: 'यूयम्', person: 'madhyama', number: 'plural', dhatu: 'पठ्', english: 'You (all) read.' },
      { wrong: 'पठमः', subject: 'वयम्', person: 'uttama', number: 'plural', dhatu: 'पठ्', english: 'We read.' },
    ],
  },
  {
    id: 'irregular',
    title: 'Assuming every verb conjugates the same way',
    explanation: 'The endings are shared, but the stem is not always the root + अ. Learn each verb\'s stem.',
    examples: [
      { wrong: 'गमति', subject: 'सः', person: 'prathama', number: 'singular', dhatu: 'गम्', english: 'He goes.' },
      { wrong: 'दृशति', subject: 'सा', person: 'prathama', number: 'singular', dhatu: 'दृश्', english: 'She sees.' },
      { wrong: 'स्थाति', subject: 'बालकः', person: 'prathama', number: 'singular', dhatu: 'स्था', english: 'The boy stands.' },
      { wrong: 'नृतति', subject: 'बालिका', person: 'prathama', number: 'singular', dhatu: 'नृत्', english: 'The girl dances.' },
      { wrong: 'करन्ति', subject: 'ते', person: 'prathama', number: 'plural', dhatu: 'कृ', english: 'They do.' },
      { wrong: 'करामि', subject: 'अहम्', person: 'uttama', number: 'singular', dhatu: 'कृ', english: 'I do.' },
    ],
  },
]
