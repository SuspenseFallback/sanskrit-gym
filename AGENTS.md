
# AGENTS.md — SanskritGym

## 1. Project Overview

Build a lightweight, interactive Sanskrit grammar practice application inspired by LanguageGym.

The primary objective is to help students practise Sanskrit grammar through automatically generated exercises, immediate feedback, and targeted repetition.

The initial focus is Sanskrit verb conjugation (धातुरूपाणि), with noun declensions (शब्दरूपाणि) potentially added later.

Prioritise:
- Accuracy of Sanskrit grammar.
- Fast and intuitive practice.
- Clean, minimal UI.
- Easy expansion to additional grammatical topics.
- Low complexity and minimal dependencies.

## 2. Technology Stack

- React
- Vite
- JavaScript (not TypeScript)
- CSS
- Sanscript.js for transliteration where appropriate.
- LocalStorage for basic progress persistence.

Do not introduce additional dependencies without a clear justification.

The application should be deployable as a static website through Vercel.

## 3. Core MVP Features

### A. Exercise Selection

Users should be able to:
- Select a grammatical topic.
- Select a specific conjugation paradigm.
- Start a practice session.
- Choose between interactive practice and worksheet mode.

Initial focus:
- लट् लकारः
- लङ् लकारः
- लृट् लकारः
- परस्मैपदम्
- आत्मनेपदम्
- प्रथमपुरुषः, मध्यमपुरुषः, उत्तमपुरुषः
- एकवचनम्, द्विवचनम्, बहुवचनम्

Do not implement all topics immediately. Build the architecture so additional paradigms can be added easily.

### B. Interactive Practice

The primary exercise format should display a Sanskrit subject or pronoun with an incomplete verb form.

Example:

रामः __________ (गम्)

The user enters the appropriate conjugated form.

Requirements:
- Generate questions from structured grammatical data.
- Accept Roman transliteration as the initial input method.
- Support Devanagari input where practical.
- Display the correct answer after submission.
- Provide immediate feedback.
- Allow users to skip questions.
- Track correct and incorrect answers.
- Allow users to retry incorrect answers.

### C. Worksheet Mode

Allow users to:
- Generate a worksheet containing 10 questions.
- Complete the worksheet offline.
- Reveal or print a separate answer key.
- Generate another worksheet.

Reuse the same question-generation and grammatical data systems as interactive practice.

### D. Progress Tracking

For the MVP:
- Track total questions answered.
- Track accuracy.
- Track performance by grammatical topic.
- Persist progress using LocalStorage.

Avoid introducing user accounts or a backend at this stage.

## 4. Sanskrit Data and Grammatical Accuracy

This is a particularly important part of the project.

Sanskrit grammatical data must be treated as authoritative structured data, not generated arbitrarily.

Requirements:
- Store conjugation paradigms in structured JSON or JavaScript data files.
- Separate grammatical data from UI components.
- Clearly identify the dhatu, lakara, pada, purusha and vachana.
- Ensure every question has a verified answer.
- Avoid inventing Sanskrit forms.
- Do not use AI to generate answers dynamically.

Never assume that all verbs follow identical conjugation patterns.

Where irregularities or alternative forms exist, represent them explicitly in the data.

Keep Sanskrit terminology consistent.

Important distinction:
- अकारान्त पुल्लिङ्ग is a noun-declension category.
- लकार, पुरुष, वचन and पद are relevant categories for verb conjugation.

Do not mix noun-declension and verb-conjugation terminology.

## 5. Transliteration

Use Sanscript.js where appropriate.

Requirements:
- Support ITRANS as the initial Roman input scheme.
- Support conversion between Roman transliteration and Devanagari.
- Design the input component so additional schemes, particularly IAST, can be supported later.
- Accept valid Devanagari input.
- Normalise input before answer comparison.
- Preserve meaningful Sanskrit distinctions, including vowel length and consonant distinctions.
- Do not mark genuinely different Sanskrit forms as equivalent merely to make answer checking easier.

Do not implement a complicated custom transliteration engine when an existing library can handle the task.

## 6. Application Architecture

Use a modular architecture.

Suggested structure:

src/
  components/
    common/
    exercises/
    navigation/
  pages/
  data/
    verbs/
    nouns/
    questions/
  utils/
    transliteration.js
    answerChecker.js
    questionGenerator.js
    storage.js
  hooks/
  styles/
  App.jsx
  main.jsx

Adapt this structure when necessary, but maintain separation between:
- UI components.
- Sanskrit grammatical data.
- Question generation.
- Answer validation.
- Transliteration.
- Progress tracking.

Avoid putting the entire application inside App.jsx.

Prefer reusable functional components and React hooks.

## 7. UI and Design Guidelines

The application should feel like a modern language-learning platform.

Design priorities:
- Minimalist and uncluttered.
- Clear visual hierarchy.
- Large, readable Sanskrit text.
- Responsive desktop and mobile layouts.
- Subtle animations and transitions.
- Immediate, understandable feedback.
- Consistent spacing and typography.

Use a restrained colour palette.

Avoid excessive gradients, unnecessary decorative elements, and overly complicated dashboards.

Sanskrit text must render correctly. Use a suitable Devanagari-compatible font with appropriate Unicode support.

The interface should prioritise the exercise itself rather than surrounding navigation.

## 8. Coding Standards

- Use JavaScript, not TypeScript.
- Use functional React components.
- Use descriptive variable and function names.
- Keep components reasonably small.
- Avoid unnecessary abstractions.
- Avoid duplicated logic.
- Keep grammatical data separate from presentation.
- Handle missing or invalid data gracefully.
- Use semantic HTML.
- Ensure accessibility for keyboard navigation.
- Avoid unnecessary dependencies.

Do not rewrite working code unnecessarily.

Preserve existing functionality when implementing new features.

## 9. Development Workflow

Before implementing a substantial feature:

1. Inspect the existing project structure.
2. Understand the relevant components and utilities.
3. Identify the minimum files that need modification.
4. Explain the proposed implementation briefly.
5. Implement the feature.

For smaller, clearly defined tasks, proceed directly to implementation.

After implementation:
- Run the production build.
- Run relevant tests if available.
- Check for runtime errors.
- Verify that existing functionality still works.
- Report modified files and outstanding issues.

Do not claim that functionality works unless it has been tested or explicitly state what remains untested.

## 10. Scope Management

This is initially a small MVP.

Do not prematurely implement:
- Authentication.
- User accounts.
- Cloud databases.
- Social features.
- Leaderboards.
- AI-generated questions.
- Complex gamification.
- Subscription systems.

Prioritise a reliable exercise engine before adding additional features.

When proposing new features, distinguish between essential MVP functionality and optional improvements.

## 11. Security and Configuration

- Never expose API keys or secrets.
- Do not introduce unnecessary backend services.
- Do not commit sensitive environment variables.
- Keep the application compatible with static hosting.

## 12. Important Instruction

Grammatical correctness is more important than feature quantity.

A small application with accurate Sanskrit exercises is preferable to a large application containing incorrect conjugations.

When uncertain about a Sanskrit grammatical rule or form, flag the uncertainty rather than silently inventing an answer.
