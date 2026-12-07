import TreatmentOptions, {
  treatmentOptionsData,
} from 'sections/campaigns-bangalore-en/TreatmentOptions';

/* City-LP treatments: same cards, ICSI copy without the success-rate claim. */
const cityTreatmentOptions = treatmentOptionsData.map((item) =>
  item.treatment === 'ICSI'
    ? {
        ...item,
        desc: "Take the first step towards parenthood with GarbhaGudi's state-of-the-art ICSI treatment, designed for couples struggling with male-factor infertility.",
      }
    : item
);

export default function CityTreatmentOptions() {
  return <TreatmentOptions branch='GarbhaGudi IVF Centre' items={cityTreatmentOptions} />;
}
