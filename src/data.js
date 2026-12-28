export const links = {
  email: 'mailto:jtse63@gmail.com',
  github: 'https://github.com/johntse1',
  linkedin: 'https://www.linkedin.com/in/john-tse/',
};

export const stats = [
  ['67%', 'faster device sync, from 60 to 20 minutes'],
  ['~$26K', 'saved a year by replacing OpenText'],
  ['1,900+', 'trading partners served with on-demand reports'],
  ['~2,000', 'transactions a week with price adjustments automated'],
];

export const route = [
  ['Purchase order arrives', 'Authenticated cXML API'],
  ['Order is acknowledged', 'X12 997'],
  ['Shipment is announced', 'X12 856 ship notice'],
  ['Invoice goes out', 'X12 810'],
];

export const work = [
  ['Two-way B2B integration', 'An authenticated cXML API for inbound Konica Minolta purchase orders, with outbound X12 invoices, ship notices and acknowledgments.', ['cXML', 'EDI X12']],
  ['Device sync, re-architected', 'Call APIs only for devices with active supply or meter alerts, cutting runtime 67% for customers with 1,000+ devices.', ['Performance', 'REST']],
  ['Financing credit approvals', 'Replaced OpenText with a direct, OAuth-secured REST integration to DLL, saving about $26,000 a year.', ['REST', 'OAuth']],
  ['Service ticket APIs', '1,400+ managed print dealers can create, view and update tickets, with least-privilege, per-endpoint permissions.', ['API design', 'Authorization']],
  ['Partner report service', 'A secured DMZ service giving 1,900+ trading partners SSRS and CSV reports, blocking denied and deleted partners.', ['SSRS', 'Security']],
  ['Automation and live data', 'EDI 845 price adjustments, Dialpad calls piped into the CRM for about 600 sales users, and real-time Amazon freight rates.', ['EDI 845', 'Webhooks']],
];

export const pipeline = [
  ['Photo', 'A card, or a grid of cards'],
  ['Read', 'Vision model and vector search'],
  ['Match', 'Fuzzy catalog lookup'],
  ['Confirm', 'Low confidence goes to manual correction'],
  ['Ledger', 'Inventory updated in one transaction'],
];

export const skills = [
  ['Core stack', ['C#', 'ASP.NET Core', 'SQL Server', 'Entity Framework Core', 'LINQ', 'React']],
  ['Also', ['TypeScript', 'JavaScript', 'VB.NET', '.NET MVC', 'React Native']],
  ['Integration', ['REST', 'SOAP/WSDL', 'Webhooks', 'EDI X12', 'cXML', 'ETL', 'SSRS']],
  ['Tools', ['Azure DevOps', 'Git', 'Jira', 'Postman', 'Supabase']],
];

// Add or remove entries here to change the "More on GitHub" cards. Public repos only.
export const featured = [
  {
    name: 'Workspace',
    repo: 'Workspace',
    text: 'Team capstone: a place for contractors to find and do work, with job listings, reviews and accounts.',
    tags: ['React', 'Express', 'MongoDB'],
  },
  {
    name: 'Zoo API',
    repo: 'ZooAPI',
    text: 'A REST API for zoos and their animals, built in C# with Entity Framework Core.',
    tags: ['C#', 'ASP.NET Core', 'MySQL'],
  },
  {
    name: 'Real-time chat',
    repo: 'chat-function',
    text: 'Two people join the same room ID and message each other live.',
    tags: ['React', 'Socket.io'],
  },
];
