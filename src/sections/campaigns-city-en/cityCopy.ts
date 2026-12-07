/* Copy for the per-city LPs (pages/campaigns/in/en/ivf-centre-*). Kept apart
 * from the ad-channel pages' copy: these pages make no "best" or success-rate
 * claims, so those items are dropped or reworded here (features and
 * treatments live in this folder's OtherServices and TreatmentOptions). */

export const getCityFaq = (city: string) => [
  {
    id: 1,
    Question: `How much does IVF treatment cost in ${city}?`,
    Answer: `The cost of IVF treatment in ${city} may vary depending on individual circumstances and treatment requirements. At GarbhaGudi IVF Centre, we offer various IVF packages starting from INR 1,60,000.`,
  },
  {
    id: 3,
    Question: 'Does GarbhaGudi Hospital provide fertility treatment?',
    Answer:
      'Yes, GarbhaGudi IVF Centre is part of GarbhaGudi Hospital, which offers a wide range of fertility treatments.',
  },
  {
    id: 4,
    Question: 'Why choose GarbhaGudi Hospital to get IVF treatment?',
    Answer:
      'GarbhaGudi IVF Centre offers advanced infertility treatments using state-of-the-art technology. Our experienced doctors provide personalised care to each patient.',
  },
  {
    id: 5,
    Question: `Who are the fertility specialists at GarbhaGudi in ${city}?`,
    Answer: `Our ${city} centre has a team of experienced fertility specialists dedicated to providing personalised care. You can read each doctor's profile above and book an appointment with them.`,
  },
  {
    id: 6,
    Question: 'Is IVF 100% accurate?',
    Answer:
      'IVF is an effective fertility treatment, but results can vary depending on individual factors.',
  },
  {
    id: 7,
    Question: 'Does insurance cover IVF cost in India?',
    Answer:
      'In India, insurance coverage for IVF treatment can vary depending on the policy and insurance provider. Please check with your insurance provider to see if IVF treatment is covered under your policy. At GarbhaGudi IVF Centre, we also offer various financing options to help make IVF treatment more affordable and accessible for our patients.',
  },
];

export const getCityRelatedSearches = (city: string) => [
  `Fertility Hospital in ${city}`,
  `Fertility Doctor in ${city}`,
  `Infertility Treatment in ${city}`,
  `Fertility Clinic in ${city}`,
  `IVF Treatment in ${city}`,
  `Low Cost IVF Treatment in ${city}`,
  `IVF centre in ${city}`,
  `IVF cost in ${city}`,
  'ivf pregnancy',
  'fertility center near me',
  'infertility treatment for female',
  'asthenozoospermia treatment',
];
