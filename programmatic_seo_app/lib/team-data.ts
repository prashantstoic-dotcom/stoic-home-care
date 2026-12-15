export interface TeamMember {
  id: string;
  name: string;
  role: string;
  qualification: string;
  qualificationLabel: string;
  summary: string;
  focusAreas: string[];
  isFounder?: boolean;
}

export const LEADERSHIP_FOUNDER: TeamMember = {
  id: 'prashant',
  name: 'Prashant',
  role: 'Founder & Owner',
  qualification: 'BBA',
  qualificationLabel: 'Education: BBA',
  summary:
    'Prashant is the Founder & Owner of Stoic Home Care. He leads the company\'s vision, strategy, growth, service quality standards, pricing and operational systems, and overall operations across Noida, Greater Noida, Ghaziabad, South Delhi, and Gurgaon.',
  focusAreas: [
    'Company Vision & Strategy',
    'Service Quality & Pricing Systems',
    'Overall NCR Operations',
  ],
  isFounder: true,
};

export const OPERATIONS_TEAM: TeamMember[] = [
  {
    id: 'preeti',
    name: 'Preeti',
    role: 'Operations & Client Coordination',
    qualification: 'D.Pharm',
    qualificationLabel: 'Education: D.Pharm',
    summary:
      'Preeti manages daily operations and client coordination at Stoic Home Care. She handles client calls, understands patient and family care needs, ensures service continuity, and keeps day-to-day team operations running smoothly.',
    focusAreas: [
      'Daily Operations',
      'Client Calls & Requirements',
      'Service Continuity',
    ],
  },
  {
    id: 'nisha',
    name: 'Nisha',
    role: 'Client Leads & Deal Closure',
    qualification: 'B.Com',
    qualificationLabel: 'Education: B.Com',
    summary:
      'Nisha manages client leads and deal closure. When a new client enquiry or phone number comes in, she leads the conversation with the family, finalizes the care plan, and coordinates timely service start.',
    focusAreas: [
      'Client Enquiries & Leads',
      'Booking Finalization',
      'Timely Service Onboarding',
    ],
  },
  {
    id: 'kamlesh',
    name: 'Kamlesh',
    role: 'Payment & Collection Coordination',
    qualification: 'D.Pharm',
    qualificationLabel: 'Education: D.Pharm',
    summary:
      'Kamlesh handles client payment and collection follow-ups. He coordinates booking amounts, advances, conveyance charges, and scheduled payments clearly according to the agreed billing schedule.',
    focusAreas: [
      'Booking & Advance Coordination',
      'Conveyance & Billing Follow-up',
      'Scheduled Collections',
    ],
  },
  {
    id: 'shivam',
    name: 'Shivam',
    role: 'Follow-up, Deal Acceleration & Staff/Vendor Sourcing',
    qualification: 'B.Sc',
    qualificationLabel: 'Education: B.Sc',
    summary:
      'Shivam manages team coordination, follow-ups, and staff sourcing. He works alongside Kamlesh on payment follow-ups, supports Nisha in faster deal closure and timely staff deployment, and coordinates with staff and vendors to expand availability of nurses, GDAs, attendants, and physiotherapists.',
    focusAreas: [
      'Payment & Deployment Follow-up',
      'Faster Lead Closure Support',
      'Nurse, GDA, Attendant & Physio Sourcing',
    ],
  },
];

export const ALL_TEAM_MEMBERS: TeamMember[] = [LEADERSHIP_FOUNDER, ...OPERATIONS_TEAM];

export function getTeamSchemaFields() {
  return {
    founder: {
      '@type': 'Person',
      name: LEADERSHIP_FOUNDER.name,
      jobTitle: LEADERSHIP_FOUNDER.role,
      hasCredential: LEADERSHIP_FOUNDER.qualification,
      description: LEADERSHIP_FOUNDER.summary,
      worksFor: {
        '@type': 'MedicalOrganization',
        name: 'Stoic Home Care',
        url: 'https://stoiccare.in',
      },
    },
    employee: OPERATIONS_TEAM.map((member) => ({
      '@type': 'Person',
      name: member.name,
      jobTitle: member.role,
      hasCredential: member.qualification,
      description: member.summary,
      worksFor: {
        '@type': 'MedicalOrganization',
        name: 'Stoic Home Care',
        url: 'https://stoiccare.in',
      },
    })),
  };
}
