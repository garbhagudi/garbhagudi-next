/* City landing pages list only the doctors attached to that city's Hygraph
 * branches (see cityDoctors.ts). Bangalore is "every branch except the other
 * cities" so a newly added Bangalore branch is picked up without a code change. */
export const CITIES = {
  bangalore: { name: 'Bangalore', branchWhere: { slug_not_in: ['davanagere', 'hosur'] } },
  davangere: { name: 'Davangere', branchWhere: { slug_in: ['davanagere'] } },
  hosur: { name: 'Hosur', branchWhere: { slug_in: ['hosur'] } },
};

export type CityKey = keyof typeof CITIES;

export type Campaign = {
  path: string;
  // Empty until the campaign's Zoho form is created: the form validates but posts nowhere.
  zohoFormActionUrl: string;
  // Set for the per-city pages; the ad-channel pages keep the Bangalore copy and static doctor list.
  city?: CityKey;
};

export const CAMPAIGNS: Record<
  'search' | 'pmax' | 'dgen' | 'meta' | 'centreBangalore' | 'centreDavangere' | 'centreHosur',
  Campaign
> = {
  search: {
    path: '/campaigns/in/en/ivf-treatment-bangalore',
    zohoFormActionUrl:
      'https://forms.zohopublic.com/GarbhaGudiIVFCentre/form/SearchCampaignGG/formperma/fMKiMIyJOyhD6xn66Rt_-eneCmuC8EfmQWjCppEnbB4/htmlRecords/submit',
  },
  pmax: {
    path: '/campaigns/in/en/ivf-pm',
    zohoFormActionUrl:
      'https://forms.zohopublic.com/GarbhaGudiIVFCentre/form/PMax/formperma/y5gt1s1hQHxk-f-Zaa9rbnqT_h4ocyKf-Txb-cj-A5w/htmlRecords/submit',
  },
  dgen: {
    path: '/campaigns/in/en/ivf-dg',
    zohoFormActionUrl:
      'https://forms.zohopublic.com/GarbhaGudiIVFCentre/form/DGen/formperma/1s-jfjltc6PljfsUTvclsjBIj3vUO3Mq7nMtgRc-PAY/htmlRecords/submit',
  },
  meta: {
    path: '/campaigns/in/en/ivf-meta',
    zohoFormActionUrl:
      'https://forms.zohopublic.com/GarbhaGudiIVFCentre/form/Meta/formperma/cZbAJGK1NYKHzpATWr4IJSJ85pqDZgSoq4peoeAZknU/htmlRecords/submit',
  },
  centreBangalore: {
    path: '/campaigns/in/en/ivf-centre-bangalore',
    zohoFormActionUrl: '',
    city: 'bangalore',
  },
  centreDavangere: {
    path: '/campaigns/in/en/ivf-centre-davangere',
    zohoFormActionUrl: '',
    city: 'davangere',
  },
  centreHosur: {
    path: '/campaigns/in/en/ivf-centre-hosur',
    zohoFormActionUrl: '',
    city: 'hosur',
  },
};

export const thankYouPath = (campaign: Campaign) => `${campaign.path}/thank-you`;
