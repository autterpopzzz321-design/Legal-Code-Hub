import { Jurisdiction, Category, Code } from '../types';

export const categories: Category[] = [
  { id: 'criminal', name: 'Criminal Law', icon: 'Shield', description: 'Crimes, penalties, and criminal procedure', codeCount: 147 },
  { id: 'civil', name: 'Civil Law', icon: 'Users', description: 'Civil rights, disputes, and remedies', codeCount: 203 },
  { id: 'tax', name: 'Tax Law', icon: 'Calendar', description: 'Taxation, revenue, and financial regulations', codeCount: 89 },
  { id: 'commercial', name: 'Commercial Law', icon: 'Heart', description: 'Business, trade, and commerce', codeCount: 156 },
  { id: 'property', name: 'Property Law', icon: 'Home', description: 'Real and personal property rights', codeCount: 78 },
  { id: 'family', name: 'Family Law', icon: 'Heart', description: 'Marriage, divorce, custody, and domestic relations', codeCount: 92 },
  { id: 'labor', name: 'Labor & Employment', icon: 'Users', description: 'Workplace rights and employment regulations', codeCount: 67 },
  { id: 'environmental', name: 'Environmental Law', icon: 'Shield', description: 'Environmental protection and natural resources', codeCount: 54 },
  { id: 'intellectual', name: 'Intellectual Property', icon: 'Star', description: 'Patents, trademarks, and copyrights', codeCount: 43 },
  { id: 'constitutional', name: 'Constitutional Law', icon: 'Shield', description: 'Constitutional rights and government powers', codeCount: 38 },
];

export const federalJurisdictions: Jurisdiction[] = [
  {
    id: 'usc',
    name: 'United States Code',
    type: 'federal',
    abbreviation: 'U.S.C.',
    codes: [
      { id: 'usc-01', title: 'Title 1 - General Provisions', description: 'Rules of construction, definitions, and general provisions', sections: 122, lastUpdated: '2024-01-15', category: 'constitutional' },
      { id: 'usc-18', title: 'Title 18 - Crimes and Criminal Procedure', description: 'Federal criminal law and procedure', sections: 5012, lastUpdated: '2024-02-20', category: 'criminal' },
      { id: 'usc-26', title: 'Title 26 - Internal Revenue Code', description: 'Federal taxation laws and regulations', sections: 9834, lastUpdated: '2024-01-01', category: 'tax' },
      { id: 'usc-11', title: 'Title 11 - Bankruptcy', description: 'Bankruptcy laws and procedures', sections: 1876, lastUpdated: '2023-12-15', category: 'commercial' },
      { id: 'usc-42', title: 'Title 42 - Public Health and Welfare', description: 'Public health, civil rights, and social programs', sections: 4521, lastUpdated: '2024-03-01', category: 'civil' },
      { id: 'usc-15', title: 'Title 15 - Commerce and Trade', description: 'Commercial regulations and trade practices', sections: 3245, lastUpdated: '2024-01-20', category: 'commercial' },
      { id: 'usc-17', title: 'Title 17 - Copyrights', description: 'Copyright law and protections', sections: 876, lastUpdated: '2023-11-30', category: 'intellectual' },
      { id: 'usc-35', title: 'Title 35 - Patents', description: 'Patent law and procedures', sections: 456, lastUpdated: '2024-02-01', category: 'intellectual' },
      { id: 'usc-29', title: 'Title 29 - Labor', description: 'Labor laws and employment standards', sections: 2134, lastUpdated: '2024-01-25', category: 'labor' },
    ],
  },
  {
    id: 'cfr',
    name: 'Code of Federal Regulations',
    type: 'federal',
    abbreviation: 'C.F.R.',
    codes: [
      { id: 'cfr-01', title: 'Title 1 - General Provisions', description: 'Administrative regulations and procedures', sections: 234, lastUpdated: '2024-01-10', category: 'constitutional' },
      { id: 'cfr-26', title: 'Title 26 - Internal Revenue', description: 'IRS regulations and tax procedures', sections: 12456, lastUpdated: '2024-01-01', category: 'tax' },
      { id: 'cfr-29', title: 'Title 29 - Labor', description: 'Department of Labor regulations', sections: 8765, lastUpdated: '2024-02-15', category: 'labor' },
      { id: 'cfr-40', title: 'Title 40 - Protection of Environment', description: 'EPA regulations and environmental standards', sections: 15678, lastUpdated: '2024-03-01', category: 'environmental' },
      { id: 'cfr-21', title: 'Title 21 - Food and Drugs', description: 'FDA regulations and food safety', sections: 9876, lastUpdated: '2024-02-28', category: 'civil' },
      { id: 'cfr-49', title: 'Title 49 - Transportation', description: 'DOT regulations and transportation safety', sections: 7654, lastUpdated: '2024-01-20', category: 'commercial' },
    ],
  },
  {
    id: 'irc',
    name: 'Internal Revenue Code',
    type: 'federal',
    abbreviation: 'I.R.C.',
    codes: [
      { id: 'irc-a', title: 'Subtitle A - Income Taxes', description: 'Individual and corporate income tax provisions', sections: 1567, lastUpdated: '2024-01-01', category: 'tax' },
      { id: 'irc-b', title: 'Subtitle B - Estate and Gift Taxes', description: 'Estate and gift tax regulations', sections: 234, lastUpdated: '2024-01-01', category: 'tax' },
      { id: 'irc-c', title: 'Subtitle C - Employment Taxes', description: 'Employment and payroll tax provisions', sections: 456, lastUpdated: '2024-01-01', category: 'tax' },
      { id: 'irc-d', title: 'Subtitle D - Miscellaneous Excise Taxes', description: 'Excise tax regulations', sections: 345, lastUpdated: '2024-01-01', category: 'tax' },
      { id: 'irc-e', title: 'Subtitle E - Alcohol, Tobacco, and Certain Other Excise Taxes', description: 'Special excise tax provisions', sections: 234, lastUpdated: '2024-01-01', category: 'tax' },
    ],
  },
  {
    id: 'ucc',
    name: 'Uniform Commercial Code',
    type: 'federal',
    abbreviation: 'U.C.C.',
    codes: [
      { id: 'ucc-1', title: 'Article 1 - General Provisions', description: 'Definitions and principles of interpretation', sections: 45, lastUpdated: '2023-07-01', category: 'commercial' },
      { id: 'ucc-2', title: 'Article 2 - Sales', description: 'Contracts for the sale of goods', sections: 725, lastUpdated: '2023-07-01', category: 'commercial' },
      { id: 'ucc-3', title: 'Article 3 - Negotiable Instruments', description: 'Promissory notes and checks', sections: 234, lastUpdated: '2023-07-01', category: 'commercial' },
      { id: 'ucc-4', title: 'Article 4 - Bank Deposits and Collections', description: 'Bank deposits and fund transfers', sections: 189, lastUpdated: '2023-07-01', category: 'commercial' },
      { id: 'ucc-9', title: 'Article 9 - Secured Transactions', description: 'Security interests in personal property', sections: 567, lastUpdated: '2023-07-01', category: 'commercial' },
    ],
  },
];

export const stateJurisdictions: Jurisdiction[] = [
  { id: 'al', name: 'Alabama', type: 'state', abbreviation: 'AL', codes: generateStateCodes('Alabama') },
  { id: 'ak', name: 'Alaska', type: 'state', abbreviation: 'AK', codes: generateStateCodes('Alaska') },
  { id: 'az', name: 'Arizona', type: 'state', abbreviation: 'AZ', codes: generateStateCodes('Arizona') },
  { id: 'ar', name: 'Arkansas', type: 'state', abbreviation: 'AR', codes: generateStateCodes('Arkansas') },
  { id: 'ca', name: 'California', type: 'state', abbreviation: 'CA', codes: generateStateCodes('California') },
  { id: 'co', name: 'Colorado', type: 'state', abbreviation: 'CO', codes: generateStateCodes('Colorado') },
  { id: 'ct', name: 'Connecticut', type: 'state', abbreviation: 'CT', codes: generateStateCodes('Connecticut') },
  { id: 'de', name: 'Delaware', type: 'state', abbreviation: 'DE', codes: generateStateCodes('Delaware') },
  { id: 'fl', name: 'Florida', type: 'state', abbreviation: 'FL', codes: generateStateCodes('Florida') },
  { id: 'ga', name: 'Georgia', type: 'state', abbreviation: 'GA', codes: generateStateCodes('Georgia') },
  { id: 'hi', name: 'Hawaii', type: 'state', abbreviation: 'HI', codes: generateStateCodes('Hawaii') },
  { id: 'id', name: 'Idaho', type: 'state', abbreviation: 'ID', codes: generateStateCodes('Idaho') },
  { id: 'il', name: 'Illinois', type: 'state', abbreviation: 'IL', codes: generateStateCodes('Illinois') },
  { id: 'in', name: 'Indiana', type: 'state', abbreviation: 'IN', codes: generateStateCodes('Indiana') },
  { id: 'ia', name: 'Iowa', type: 'state', abbreviation: 'IA', codes: generateStateCodes('Iowa') },
  { id: 'ks', name: 'Kansas', type: 'state', abbreviation: 'KS', codes: generateStateCodes('Kansas') },
  { id: 'ky', name: 'Kentucky', type: 'state', abbreviation: 'KY', codes: generateStateCodes('Kentucky') },
  { id: 'la', name: 'Louisiana', type: 'state', abbreviation: 'LA', codes: generateStateCodes('Louisiana') },
  { id: 'me', name: 'Maine', type: 'state', abbreviation: 'ME', codes: generateStateCodes('Maine') },
  { id: 'md', name: 'Maryland', type: 'state', abbreviation: 'MD', codes: generateStateCodes('Maryland') },
  { id: 'ma', name: 'Massachusetts', type: 'state', abbreviation: 'MA', codes: generateStateCodes('Massachusetts') },
  { id: 'mi', name: 'Michigan', type: 'state', abbreviation: 'MI', codes: generateStateCodes('Michigan') },
  { id: 'mn', name: 'Minnesota', type: 'state', abbreviation: 'MN', codes: generateStateCodes('Minnesota') },
  { id: 'ms', name: 'Mississippi', type: 'state', abbreviation: 'MS', codes: generateStateCodes('Mississippi') },
  { id: 'mo', name: 'Missouri', type: 'state', abbreviation: 'MO', codes: generateStateCodes('Missouri') },
  { id: 'mt', name: 'Montana', type: 'state', abbreviation: 'MT', codes: generateStateCodes('Montana') },
  { id: 'ne', name: 'Nebraska', type: 'state', abbreviation: 'NE', codes: generateStateCodes('Nebraska') },
  { id: 'nv', name: 'Nevada', type: 'state', abbreviation: 'NV', codes: generateStateCodes('Nevada') },
  { id: 'nh', name: 'New Hampshire', type: 'state', abbreviation: 'NH', codes: generateStateCodes('New Hampshire') },
  { id: 'nj', name: 'New Jersey', type: 'state', abbreviation: 'NJ', codes: generateStateCodes('New Jersey') },
  { id: 'nm', name: 'New Mexico', type: 'state', abbreviation: 'NM', codes: generateStateCodes('New Mexico') },
  { id: 'ny', name: 'New York', type: 'state', abbreviation: 'NY', codes: generateStateCodes('New York') },
  { id: 'nc', name: 'North Carolina', type: 'state', abbreviation: 'NC', codes: generateStateCodes('North Carolina') },
  { id: 'nd', name: 'North Dakota', type: 'state', abbreviation: 'ND', codes: generateStateCodes('North Dakota') },
  { id: 'oh', name: 'Ohio', type: 'state', abbreviation: 'OH', codes: generateStateCodes('Ohio') },
  { id: 'ok', name: 'Oklahoma', type: 'state', abbreviation: 'OK', codes: generateStateCodes('Oklahoma') },
  { id: 'or', name: 'Oregon', type: 'state', abbreviation: 'OR', codes: generateStateCodes('Oregon') },
  { id: 'pa', name: 'Pennsylvania', type: 'state', abbreviation: 'PA', codes: generateStateCodes('Pennsylvania') },
  { id: 'ri', name: 'Rhode Island', type: 'state', abbreviation: 'RI', codes: generateStateCodes('Rhode Island') },
  { id: 'sc', name: 'South Carolina', type: 'state', abbreviation: 'SC', codes: generateStateCodes('South Carolina') },
  { id: 'sd', name: 'South Dakota', type: 'state', abbreviation: 'SD', codes: generateStateCodes('South Dakota') },
  { id: 'tn', name: 'Tennessee', type: 'state', abbreviation: 'TN', codes: generateStateCodes('Tennessee') },
  { id: 'tx', name: 'Texas', type: 'state', abbreviation: 'TX', codes: generateStateCodes('Texas') },
  { id: 'ut', name: 'Utah', type: 'state', abbreviation: 'UT', codes: generateStateCodes('Utah') },
  { id: 'vt', name: 'Vermont', type: 'state', abbreviation: 'VT', codes: generateStateCodes('Vermont') },
  { id: 'va', name: 'Virginia', type: 'state', abbreviation: 'VA', codes: generateStateCodes('Virginia') },
  { id: 'wa', name: 'Washington', type: 'state', abbreviation: 'WA', codes: generateStateCodes('Washington') },
  { id: 'wv', name: 'West Virginia', type: 'state', abbreviation: 'WV', codes: generateStateCodes('West Virginia') },
  { id: 'wi', name: 'Wisconsin', type: 'state', abbreviation: 'WI', codes: generateStateCodes('Wisconsin') },
  { id: 'wy', name: 'Wyoming', type: 'state', abbreviation: 'WY', codes: generateStateCodes('Wyoming') },
];

function generateStateCodes(stateName: string): Code[] {
  return [
    { id: `${stateName.toLowerCase()}-criminal`, title: 'Criminal Code', description: `${stateName} criminal statutes and penalties`, sections: Math.floor(Math.random() * 2000) + 500, lastUpdated: '2024-01-15', category: 'criminal' },
    { id: `${stateName.toLowerCase()}-civil`, title: 'Civil Code', description: `${stateName} civil procedure and remedies`, sections: Math.floor(Math.random() * 1500) + 300, lastUpdated: '2024-02-01', category: 'civil' },
    { id: `${stateName.toLowerCase()}-family`, title: 'Family Code', description: `${stateName} family law and domestic relations`, sections: Math.floor(Math.random() * 800) + 200, lastUpdated: '2024-01-20', category: 'family' },
    { id: `${stateName.toLowerCase()}-property`, title: 'Property Code', description: `${stateName} real and personal property laws`, sections: Math.floor(Math.random() * 600) + 150, lastUpdated: '2024-02-10', category: 'property' },
    { id: `${stateName.toLowerCase()}-commercial`, title: 'Commercial Code', description: `${stateName} business and commerce regulations`, sections: Math.floor(Math.random() * 1000) + 400, lastUpdated: '2024-01-25', category: 'commercial' },
    { id: `${stateName.toLowerCase()}-tax`, title: 'Tax Code', description: `${stateName} taxation and revenue laws`, sections: Math.floor(Math.random() * 500) + 100, lastUpdated: '2024-01-01', category: 'tax' },
  ];
}

export function searchCodes(query: string, jurisdictions: Jurisdiction[]): { code: Code; jurisdiction: Jurisdiction }[] {
  const lowerQuery = query.toLowerCase();
  const results: { code: Code; jurisdiction: Jurisdiction }[] = [];
  
  jurisdictions.forEach(jurisdiction => {
    jurisdiction.codes.forEach(code => {
      if (
        code.title.toLowerCase().includes(lowerQuery) ||
        code.description.toLowerCase().includes(lowerQuery) ||
        jurisdiction.name.toLowerCase().includes(lowerQuery)
      ) {
        results.push({ code, jurisdiction });
      }
    });
  });
  
  return results;
}