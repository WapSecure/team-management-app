import { Team } from '@/types/team';
import { faker } from '@faker-js/faker';

const nigerianBanks = [
  'Access Bank Nigeria',
  'First Bank of Nigeria',
  'Guaranty Trust Bank',
  'Zenith Bank',
  'United Bank for Africa',
  'First City Monument Bank',
  'Stanbic IBTC Bank',
  'Union Bank of Nigeria',
  'Sterling Bank',
  'Wema Bank',
  'Polaris Bank',
  'Fidelity Bank',
  'Keystone Bank',
  'Unity Bank',
  'Ecobank Nigeria',
  'Heritage Bank',
  'Standard Chartered Bank Nigeria',
  'Citibank Nigeria',
  'Coronation Merchant Bank',
  'Rand Merchant Bank Nigeria'
];

const statuses = ['Active', 'Inactive'] as const;

export const generateMockTeams = (count: number = 500): Team[] => {
  return Array.from({ length: count }, (_, index) => ({
    id: `team-${index + 1}`,
    name: faker.helpers.arrayElement([
      'IT Support',
      'Customer Service',
      'Sales Team',
      'Marketing Team',
      'HR Team',
      'Finance Team',
      'Operations Team',
      'Technical Support',
      'Development Team',
      'Quality Assurance'
    ]),
    description: faker.company.catchPhrase(),
    code: `T${String(index + 1).padStart(3, '0')}`,
    email: `team${index + 1}@${faker.helpers.arrayElement(nigerianBanks).toLowerCase().replace(/\s+/g, '')}.com`,
    entity: faker.helpers.arrayElement(nigerianBanks),
    manager: faker.person.fullName(),
    status: faker.helpers.arrayElement(statuses),
    createdAt: faker.date.past(),
    updatedAt: faker.date.recent(),
  }));
};

export const mockTeams = generateMockTeams(500);

// Export banks for use in other components
export { nigerianBanks };