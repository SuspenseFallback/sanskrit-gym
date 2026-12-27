// The Notes curriculum: sections, lesson order and metadata. To add a lesson, write its content
// file in ./lessons and add one entry here; the Notes pages, sidebar and next/previous links
// are built from this list.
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

export const notesSections = [
  { id: 'verbs', letter: 'A', title: 'Verbs', sanskrit: 'धातवः' },
  { id: 'nouns', letter: 'B', title: 'Nouns', sanskrit: 'शब्दरूपाणि' },
  { id: 'pronouns', letter: 'C', title: 'Pronouns', sanskrit: 'सर्वनामानि' },
  { id: 'foundations', letter: 'D', title: 'Grammatical foundations', sanskrit: 'मूलतत्त्वानि' },
]

const lessonList = [
  { id: 'verbs-introduction', section: 'verbs', title: 'Introduction to Sanskrit verbs', sanskrit: 'धातवः', content: verbsIntroduction },
  { id: 'lat-lakara', section: 'verbs', title: 'Present tense', sanskrit: 'लट् लकारः', content: latLakara, practice: true },
  { id: 'lan-lakara', section: 'verbs', title: 'Past tense', sanskrit: 'लङ् लकारः', content: lanLakara, practice: true },
  { id: 'lrt-lakara', section: 'verbs', title: 'Future tense', sanskrit: 'लृट् लकारः', content: lrtLakara, practice: true },
  { id: 'conjugation-guide', section: 'verbs', title: 'Conjugation practice guide', sanskrit: 'रूपनिर्णयः', content: conjugationGuide, practice: true },
  { id: 'nouns-introduction', section: 'nouns', title: 'Introduction to Sanskrit nouns', sanskrit: 'शब्दाः', content: nounsIntroduction, practice: true },
  { id: 'prathama-vibhakti', section: 'nouns', title: 'Nominative case', sanskrit: 'प्रथमा विभक्तिः', content: prathamaVibhakti, practice: true },
  { id: 'eight-cases', section: 'nouns', title: 'The eight cases', sanskrit: 'विभक्तयः', content: eightCases, practice: true },
  { id: 'akaranta-pumlinga', section: 'nouns', title: 'Masculine nouns in -a (राम)', sanskrit: 'अकारान्त पुंलिङ्गम्', content: akarantaPumlinga, practice: true },
  { id: 'akaranta-strilinga', section: 'nouns', title: 'Feminine nouns in -ā (रमा)', sanskrit: 'आकारान्त स्त्रीलिङ्गम्', content: akarantaStrilinga, practice: true },
  { id: 'akaranta-napumsakalinga', section: 'nouns', title: 'Neuter nouns in -a (फल)', sanskrit: 'अकारान्त नपुंसकलिङ्गम्', content: akarantaNapumsakalinga, practice: true },
  { id: 'ikaranta-pumlinga', section: 'nouns', title: 'Masculine nouns in -i (हरि)', sanskrit: 'इकारान्त पुंलिङ्गम्', content: ikarantaPumlinga, practice: true },
  { id: 'ukaranta-pumlinga', section: 'nouns', title: 'Masculine nouns in -u (गुरु)', sanskrit: 'उकारान्त पुंलिङ्गम्', content: ukarantaPumlinga, practice: true },
  { id: 'iikaranta-strilinga', section: 'nouns', title: 'Feminine nouns in -ī (नदी)', sanskrit: 'ईकारान्त स्त्रीलिङ्गम्', content: iikarantaStrilinga, practice: true },
  { id: 'ikaranta-strilinga', section: 'nouns', title: 'Feminine nouns in -i (मति)', sanskrit: 'इकारान्त स्त्रीलिङ्गम्', content: ikarantaStrilinga, practice: true },
  { id: 'ukaranta-napumsakalinga', section: 'nouns', title: 'Neuter nouns in -u (मधु)', sanskrit: 'उकारान्त नपुंसकलिङ्गम्', content: ukarantaNapumsakalinga, practice: true },
  { id: 'personal-pronouns', section: 'pronouns', title: 'Personal pronouns', sanskrit: 'सर्वनामानि', content: personalPronouns, practice: true },
  { id: 'pronoun-declensions', section: 'pronouns', title: 'Pronoun declensions', sanskrit: 'सर्वनामरूपाणि', content: pronounDeclensions },
  { id: 'gender', section: 'foundations', title: 'Grammatical gender', sanskrit: 'लिङ्गम्', content: gender },
  { id: 'number', section: 'foundations', title: 'Grammatical number', sanskrit: 'वचनम्', content: number, practice: true },
  { id: 'person', section: 'foundations', title: 'Grammatical person', sanskrit: 'पुरुषः', content: person, practice: true },
]

// Each lesson gets its curriculum number from its position.
export const lessons = lessonList.map((lesson, index) => ({ ...lesson, number: index + 1 }))

export const lessonsById = new Map(lessons.map((lesson) => [lesson.id, lesson]))

export function lessonNeighbours(lessonId) {
  const index = lessons.findIndex(({ id }) => id === lessonId)
  return { previous: lessons[index - 1] ?? null, next: lessons[index + 1] ?? null }
}

export function sectionOf(lesson) {
  return notesSections.find(({ id }) => id === lesson.section)
}
