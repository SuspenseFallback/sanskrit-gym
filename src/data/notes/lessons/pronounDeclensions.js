// Lesson 10 — Pronoun declensions.

export default {
  intro: 'Pronouns change for case just as nouns do: "I, me, by me, for me, from me, my, in me". This lesson gives the full tables and shows where pronouns differ from nouns.',
  sections: [
    {
      id: 'idea',
      title: 'Pronouns have cases too',
      blocks: [
        { type: 'text', text: 'English keeps only traces of this (I / me / my). Sanskrit pronouns have a full set of forms, one for each case except the vocative:' },
        { type: 'examples', label: 'Pronouns in different cases', items: [
          { sa: '++मम++ पुस्तकम् ==पतति==।', english: 'My book falls.' },
          { sa: 'सीता ++मया++ सह ==गच्छति==।', english: 'Sita goes with me.' },
          { sa: 'बालकः ++तम्++ ==पश्यति==।', english: 'The boy sees him.' },
          { sa: '++तस्मिन्++ वने गजाः ==तिष्ठन्ति==।', english: 'The elephants stand in that forest.' },
          { sa: '++अस्माकम्++ गृहम् ==तिष्ठति==।', english: 'Our house stands.' },
        ] },
      ],
    },
    {
      id: 'tables',
      title: 'Complete tables',
      blocks: [
        { type: 'text', text: 'अस्मद् and युष्मद् have no gender. तद् has a table for each gender. Pronouns have no vocative.' },
        { type: 'declensions', ids: ['asmad', 'yushmad', 'tad-m', 'tad-f', 'tad-n'] },
        {
          type: 'callout',
          tone: 'advanced',
          title: 'The short forms',
          text: 'Some cases of अस्मद् and युष्मद् also have short forms, shown under the main forms: मा, मे, नौ, नः; त्वा, ते, वाम्, वः. They are never used at the start of a sentence, or when joined by च ("and"), वा ("or") or एव ("only"): say मम च, not मे च. When in doubt, use the full form.',
        },
      ],
    },
    {
      id: 'compare',
      title: 'Pronouns compared with nouns',
      blocks: [
        { type: 'text', text: 'Masculine तद् looks like बालक in many cases, but not all. The differences:' },
        {
          type: 'table',
          head: ['Case, number', 'बालक (noun)', 'तद् (pronoun)'],
          rows: [
            ['प्रथमा, बहु', '++बालकाः++', '++ते++'],
            ['चतुर्थी, एक', '++बालकाय++', '++तस्मै++'],
            ['पञ्चमी, एक', '++बालकात्++', '++तस्मात्++'],
            ['षष्ठी, बहु', '++बालकानाम्++', '++तेषाम्++'],
            ['सप्तमी, एक', '++बालके++', '++तस्मिन्++'],
          ],
        },
        { type: 'text', text: 'The same pronoun endings (-स्मै, -स्मात्, -स्मिन्, -एषाम्) appear in other pronouns such as सर्व ("all"), so they are worth learning as a set.' },
        {
          type: 'list',
          items: [
            'Pronouns have no सम्बोधनम्.',
            'अस्मद् and युष्मद् have no gender; nouns always do.',
            'A pronoun takes the gender and number of the noun it stands for: सः for बालकः, सा for बालिका, तत् for फलम्.',
          ],
        },
      ],
    },
  ],
  summary: [
    'Pronouns decline for seven cases; they have no vocative.',
    'मम "my", तव "your", तस्य "his", तस्याः "her", अस्माकम् "our".',
    'तद् differs from बालक in -स्मै, -स्मात्, -स्मिन्, -एषाम् and the plural ते.',
    'The short forms (मे, ते, नः, वः …) are advanced: use full forms to start with.',
  ],
}
