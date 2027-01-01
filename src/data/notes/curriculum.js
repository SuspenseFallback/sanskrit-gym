// The Notes curriculum: sections and lesson metadata. To add a lesson, write its content
// file in ./lessons, add one entry here for the Notes pages and sidebar, and place it on the
// learning path in learningPath.js. Then update the lesson numbers in links: the tests list them.
import akarantaNapumsakalinga from './lessons/akarantaNapumsakalinga.js'
import akarantaPumlinga from './lessons/akarantaPumlinga.js'
import akarantaStrilinga from './lessons/akarantaStrilinga.js'
import conjugationGuide from './lessons/conjugationGuide.js'
import eightCases from './lessons/eightCases.js'
import gender from './lessons/gender.js'
import iikarantaStrilinga from './lessons/iikarantaStrilinga.js'
import ikarantaPumlinga from './lessons/ikarantaPumlinga.js'
import ikarantaStrilinga from './lessons/ikarantaStrilinga.js'
import lanLakara from './lessons/lanLakara.js'
import latLakara from './lessons/latLakara.js'
import lrtLakara from './lessons/lrtLakara.js'
import nounsIntroduction from './lessons/nounsIntroduction.js'
import number from './lessons/number.js'
import person from './lessons/person.js'
import personalPronouns from './lessons/personalPronouns.js'
import prathamaVibhakti from './lessons/prathamaVibhakti.js'
import pronounDeclensions from './lessons/pronounDeclensions.js'
import ukarantaNapumsakalinga from './lessons/ukarantaNapumsakalinga.js'
import ukarantaPumlinga from './lessons/ukarantaPumlinga.js'
import verbsIntroduction from './lessons/verbsIntroduction.js'
import { pathStrands } from './learningPath.js'

// The strands of the learning path, lettered A, B, C …
export const notesSections = pathStrands.map(({ id, title, sanskrit }, index) => ({ id, title, sanskrit, letter: String.fromCharCode(65 + index) }))

const lessonList = [
  { id: 'verbs-introduction', title: 'Introduction to Sanskrit verbs', sanskrit: 'धातवः', content: verbsIntroduction },
  { id: 'number', title: 'Grammatical number', sanskrit: 'वचनम्', content: number, practice: true },
  { id: 'person', title: 'Grammatical person', sanskrit: 'पुरुषः', content: person, practice: true },
  { id: 'lat-lakara', title: 'Present tense', sanskrit: 'लट् लकारः', content: latLakara, practice: true },
  { id: 'lan-lakara', title: 'Past tense', sanskrit: 'लङ् लकारः', content: lanLakara, practice: true },
  { id: 'lrt-lakara', title: 'Future tense', sanskrit: 'लृट् लकारः', content: lrtLakara, practice: true },
  { id: 'conjugation-guide', title: 'Conjugation practice guide', sanskrit: 'रूपनिर्णयः', content: conjugationGuide, practice: true },
  { id: 'nouns-introduction', title: 'Introduction to Sanskrit nouns', sanskrit: 'शब्दाः', content: nounsIntroduction, practice: true },
  { id: 'gender', title: 'Grammatical gender', sanskrit: 'लिङ्गम्', content: gender },
  { id: 'prathama-vibhakti', title: 'Nominative case', sanskrit: 'प्रथमा विभक्तिः', content: prathamaVibhakti, practice: true },
  { id: 'eight-cases', title: 'The eight cases', sanskrit: 'विभक्तयः', content: eightCases, practice: true },
  { id: 'akaranta-pumlinga', title: 'Masculine nouns in -a (राम)', sanskrit: 'अकारान्त पुंलिङ्गम्', content: akarantaPumlinga, practice: true },
  { id: 'akaranta-strilinga', title: 'Feminine nouns in -ā (रमा)', sanskrit: 'आकारान्त स्त्रीलिङ्गम्', content: akarantaStrilinga, practice: true },
  { id: 'akaranta-napumsakalinga', title: 'Neuter nouns in -a (फल)', sanskrit: 'अकारान्त नपुंसकलिङ्गम्', content: akarantaNapumsakalinga, practice: true },
  { id: 'ikaranta-pumlinga', title: 'Masculine nouns in -i (हरि)', sanskrit: 'इकारान्त पुंलिङ्गम्', content: ikarantaPumlinga, practice: true },
  { id: 'ukaranta-pumlinga', title: 'Masculine nouns in -u (गुरु)', sanskrit: 'उकारान्त पुंलिङ्गम्', content: ukarantaPumlinga, practice: true },
  { id: 'ukaranta-napumsakalinga', title: 'Neuter nouns in -u (मधु)', sanskrit: 'उकारान्त नपुंसकलिङ्गम्', content: ukarantaNapumsakalinga, practice: true },
  { id: 'iikaranta-strilinga', title: 'Feminine nouns in -ī (नदी)', sanskrit: 'ईकारान्त स्त्रीलिङ्गम्', content: iikarantaStrilinga, practice: true },
  { id: 'ikaranta-strilinga', title: 'Feminine nouns in -i (मति)', sanskrit: 'इकारान्त स्त्रीलिङ्गम्', content: ikarantaStrilinga, practice: true },
  { id: 'personal-pronouns', title: 'Personal pronouns', sanskrit: 'सर्वनामानि', content: personalPronouns, practice: true },
  { id: 'pronoun-declensions', title: 'Pronoun declensions', sanskrit: 'सर्वनामरूपाणि', content: pronounDeclensions },
]

// The learning path decides the order, and with it each lesson's number and section.
export const lessons = pathStrands
  .flatMap(({ id: section, steps }) => steps.map((step) => ({ ...lessonList.find(({ id }) => id === step.id), section })))
  .map((lesson, index) => ({ ...lesson, number: index + 1 }))

export const lessonsById = new Map(lessons.map((lesson) => [lesson.id, lesson]))

export function sectionOf(lesson) {
  return notesSections.find(({ id }) => id === lesson.section)
}
