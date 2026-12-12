// Verb-conjugation categories (पुरुष and वचन). Shared by the verb and subject data.

export const persons = {
  prathama: { label: 'प्रथमपुरुषः' },
  madhyama: { label: 'मध्यमपुरुषः' },
  uttama: { label: 'उत्तमपुरुषः' },
}

export const numbers = {
  singular: { label: 'एकवचनम्' },
  dual: { label: 'द्विवचनम्' },
  plural: { label: 'बहुवचनम्' },
}

export const personKeys = Object.keys(persons)
export const numberKeys = Object.keys(numbers)
