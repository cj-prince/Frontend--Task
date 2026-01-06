import { NextApiRequest, NextApiResponse } from 'next';

const data = {
  sections: [
    { id: 1, title: 'Section 1', header: 'Excepteur sint occaecat cupidatat non proident', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
    { id: 2, title: 'Section 2', header: 'Commodo consequat', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
    { id: 3, title: 'Section 3', header: 'Commodo consequat', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' }
  ],
  dataSource: [
    { id: 1, author: 'Sawyer Merritt', date: 'November 20, 2025', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do...' },
    { id: 2, author: 'Jessibeesocial', date: 'November 20, 2025', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do...' }
  ],
  demographics: [
    { label: 'Total Users', value: '12,401', trend: '+12%' },
    { label: 'Sentiments', value: '88%', trend: '+2.4%' }
  ]
};

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    return res.status(200).json(data);
  }

  res.setHeader('Allow', ['GET']);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
