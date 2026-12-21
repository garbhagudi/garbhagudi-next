import CampaignLandingPage from 'sections/campaigns-bangalore-en/CampaignLandingPage';
import { CAMPAIGNS } from 'sections/campaigns-bangalore-en/campaigns';
import { type CityDoctor, getCityDoctors } from 'sections/campaigns-bangalore-en/cityDoctors';

/* Hosur city page: lists only the doctors on the Hosur branches. Its Zoho form
 * is not connected yet — see campaigns.ts. */
export default function IvfCentreHosurLandingPage({ doctors }: { doctors: CityDoctor[] }) {
  return <CampaignLandingPage campaign={CAMPAIGNS.centreHosur} doctors={doctors} />;
}

/* Ads LP: no global nav/footer — see hideChrome in _app. The page brings its
 * own Header/Footer; the round phone/WhatsApp/SalesIQ widgets still come
 * from _app. */
IvfCentreHosurLandingPage.hideChrome = true;
/* The mobile FloatPhone bar sits over the hero banner, and the sticky Header
 * already carries the number. */
IvfCentreHosurLandingPage.hideFloatPhone = true;

export const getStaticProps = async () => ({
  props: { doctors: await getCityDoctors('hosur') },
  revalidate: 180,
});
