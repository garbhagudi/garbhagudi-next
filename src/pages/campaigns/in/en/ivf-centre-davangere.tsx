import CampaignLandingPage from 'sections/campaigns-bangalore-en/CampaignLandingPage';
import { CAMPAIGNS } from 'sections/campaigns-bangalore-en/campaigns';
import { type CityDoctor, getCityDoctors } from 'sections/campaigns-bangalore-en/cityDoctors';

/* Davangere city page: lists only the doctors on the Davangere branches. Its Zoho form
 * is not connected yet — see campaigns.ts. */
export default function IvfCentreDavangereLandingPage({ doctors }: { doctors: CityDoctor[] }) {
  return <CampaignLandingPage campaign={CAMPAIGNS.centreDavangere} doctors={doctors} />;
}
IvfCentreDavangereLandingPage.hideChrome = true;

IvfCentreDavangereLandingPage.hideFloatPhone = true;

export const getStaticProps = async () => ({
  props: { doctors: await getCityDoctors('davangere') },
  revalidate: 180,
});
