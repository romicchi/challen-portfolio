// Everything you are likely to edit lives in this file.
import type { Color } from '@/components/motion';

export const site = {
  name: 'Challen Jerome Uykieng',
  shortName: 'Challen Uykieng',
  email: 'Jrucklebell@gmail.com',
  location: 'Philippines',
  cv: '/Challen_Uykieng_Resume.pdf',
  // Shows or hides the GitHub button on the Contact page.
  showGithub: true,
  github: 'https://github.com/romicchi',
};

export type Shot = { src: string; alt: string; ratio: number; caption?: string };
export type Project = {
  slug: string;
  /** lime, coral, violet, sun or sky */
  color: Color;
  title: string;
  kind: string;
  date: string;
  role: string;
  summary: string;
  body: string[];
  did: string[];
  stack: string[];
  status: string;
  link?: { label: string; url: string };
  cover: Shot;
  shots: Shot[];
};

export const projects: Project[] = [
  {
    slug: 'wagtail-cottage',
    color: 'coral',
    title: 'Wagtail Cottage',
    kind: 'Client website',
    date: 'December 2026',
    role: 'Developer',
    summary: 'A holiday rental in Queensland, Australia, where guests can now book directly on the site.',
    body: [
      'The owner of a three-bedroom cottage in Atherton had an Airbnb listing and wanted a website of her own. It had to show the house at its best and make booking easy.',
      'The first version sent guests to Airbnb. The current one has the Hospitable booking widget built in, so guests can pick dates and see prices without leaving the site.',
    ],
    did: [
      'Built the responsive site with Expo and published it on Firebase.',
      'Added the live availability calendar and booking widget.',
      'Made the photo gallery, location map, house information and local markets pages.',
    ],
    stack: ['TypeScript', 'Expo', 'React Native Web', 'Firebase Hosting', 'Hospitable'],
    status: 'Live',
    link: { label: 'Visit Wagtail Cottage', url: 'https://wagtail-cottage.web.app' },
    cover: { src: '/images/wagtail-home.jpg', alt: 'Wagtail Cottage home page with a photo of the red cottage', ratio: 1374 / 868 },
    shots: [
      { src: '/images/wagtail-home.jpg', alt: 'Wagtail Cottage home page', ratio: 1374 / 868, caption: 'Home page' },
      { src: '/images/wagtail-booking.jpg', alt: 'Booking calendar beside the house rules', ratio: 1374 / 868, caption: 'Booking calendar with live availability' },
      { src: '/images/wagtail-markets.jpg', alt: 'List of local markets by town', ratio: 1374 / 868, caption: 'Guide to local markets' },
    ],
  },
  {
    slug: 'gener',
    color: 'violet',
    title: 'GeNER',
    kind: 'Undergraduate thesis',
    date: 'February 2023 to January 2024',
    role: 'Project leader and main writer',
    summary: 'A library of open educational resources for Leyte Normal University that sorts its own documents.',
    body: [
      'GeNER stands for Generative Nexus of Educational Resource Assistant. Teachers upload learning materials, and students search, save and discuss them.',
      'I led the team and wrote most of the thesis. On the code side, I built the Python service that reads each upload and suggests its discipline, keywords and summary. My teammates built much of the Laravel application.',
    ],
    did: [
      'Trained a document classifier with TF-IDF and a support vector machine.',
      'Built the Flask service for classification, keywords, summaries and chatbot answers.',
      'Added discipline management, live search and unit tests to the Laravel app.',
    ],
    stack: ['Laravel', 'Python', 'Flask', 'scikit-learn', 'OpenAI API', 'MySQL'],
    status: 'Completed in 2024, no longer online',
    cover: { src: '/images/gener-cover.jpg', alt: 'GeNER page for uploading and managing resources', ratio: 992 / 640 },
    shots: [
      { src: '/images/gener-uploads.jpg', alt: 'Resource management page with an upload form', ratio: 1912 / 874, caption: 'Where teachers upload and manage resources' },
      { src: '/images/gener-disciplines.jpg', alt: 'Admin table of academic disciplines', ratio: 1890 / 870, caption: 'Managing disciplines in an early version of the admin area' },
    ],
  },
  {
    slug: 'insider-divers',
    color: 'sky',
    title: 'Insider Divers',
    kind: 'Internship client project',
    date: 'March to April 2024',
    role: 'Sole developer',
    summary: 'A system for a dive company to keep its clients, trips, flights and trip leaders in one place.',
    body: [
      'This was a client project at HMP Consulting, and I was the only developer on it.',
      'I built the core of the system before my internship ended. The project was still in progress when I left.',
    ],
    did: [
      'Designed the MySQL database that links clients, trips, hotels, flights and leaders.',
      'Built management screens with data tables for clients, trips, flights and leaders.',
      'Set up user accounts and login.',
    ],
    stack: ['Laravel', 'Livewire', 'MySQL', 'Tailwind CSS'],
    status: 'In progress when my internship ended',
    cover: { src: '/images/insider-divers-cover.jpg', alt: 'Design of the client management page in yellow and black', ratio: 1010 / 652 },
    shots: [
      { src: '/images/insider-divers.jpg', alt: 'Design of the client management page with search, filters and a table of sample clients', ratio: 1010 / 717, caption: 'Figma design for the client management page, with sample data' },
    ],
  },
  {
    slug: 'document-ocr',
    color: 'lime',
    title: 'Document OCR tool',
    kind: 'Client project',
    date: 'September to October 2024',
    role: 'Developer',
    summary: 'Reads a scanned school document, pulls out the text and works out what kind of document it is.',
    body: [
      'A client wanted people to upload a document on their existing website instead of typing its details into a form. I built this as an add-on for that site.',
      'The tool cleans up the scan, extracts the text and uses it to recognize birth certificates, enrollment forms, report cards and ID photos. That text can then be used to fill in the client’s form.',
    ],
    did: [
      'Improved scan quality with OpenCV before reading the text.',
      'Extracted the text with the Tesseract engine.',
      'Wrote the rules that identify each document type, and packaged the tool as a Windows app.',
    ],
    stack: ['Python', 'Flask', 'OpenCV', 'Tesseract'],
    status: 'Working tool, packaged for Windows',
    cover: { src: '/images/ocr-cover.jpg', alt: 'A scanned form beside the text the tool read from it', ratio: 1085 / 700 },
    shots: [
      { src: '/images/ocr-demo.jpg', alt: 'A scanned form, the cleaned-up version, and the text and document type the tool found', ratio: 1400 / 690, caption: 'A demonstration on a made-up form. The text and document type are what the code returned.' },
    ],
  },
  {
    slug: 'berliner-brotfabrik',
    color: 'sun',
    title: 'Berliner Brotfabrik',
    kind: 'Internship client website',
    date: 'February to April 2024',
    role: 'Developer in a team',
    summary: 'A website for a German bakery and cafe in Tasikmalaya, Indonesia, with a menu the staff can edit.',
    body: [
      'This was a team project at HMP Consulting. The site presented the bakery’s menu and story, and an admin page let staff keep the menu up to date.',
      'HMP Consulting gave me a Certificate of Recognition for my work on it. The site is no longer online, so these are the design mockups with placeholder text.',
    ],
    did: [
      'Got menu item editing working in the admin page.',
      'Added a confirmation step before changes are saved.',
      'Prepared menu photos and corrected the site’s text.',
    ],
    stack: ['Laravel', 'Livewire', 'HTML', 'CSS'],
    status: 'Completed in 2024, no longer online',
    cover: { src: '/images/berliner-cover.jpg', alt: 'Mockup of the bakery home page with its half-timbered building', ratio: 1029 / 660 },
    shots: [
      { src: '/images/berliner-home.jpg', alt: 'Mockup of the bakery home page', ratio: 1029 / 2048, caption: 'Home page mockup' },
      { src: '/images/berliner-menu.jpg', alt: 'Mockup of the bakery menu page', ratio: 1029 / 2048, caption: 'Menu page mockup' },
    ],
  },
];

export const jobs = [
  {
    title: 'IT Helpdesk, Data Reporting and Systems Support',
    place: 'Virtual Staffing Solutions, assigned to Veritas Alliance Inc. in Ontario, Canada',
    date: 'July 2024 to present',
    points: [
      'Produce daily, weekly and month-end reports for clients in Canada, the US and the UK, on a team that completes more than 50 tracked reports and processes each working day.',
      'Cut the time for one recurring client report from about 30 minutes to 2 by mastering the Excel workflow.',
      'Support about 90 agents: roughly 50 in person in the Philippines and 40 in Canada through AnyDesk.',
      'Pull, clean and organize raw account data, and load client files received over SFTP and FTP.',
      'Coordinate with IT, networking and management teams during network and tool outages.',
    ],
  },
  {
    title: 'Website Developer, Intern',
    place: 'HMP Consulting Co.',
    date: 'February to April 2024',
    points: [
      'Developed the core of a trip management system for a dive company as its only developer.',
      'Worked in a team on the Berliner Brotfabrik bakery website, and received a Certificate of Recognition for it.',
    ],
  },
];

export const skills: { name: string; color: Color; note: string; items: string[] }[] = [
  { name: 'Websites and apps', color: 'coral', note: 'What I most want to do next.', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Expo', 'React Native Web', 'Tailwind CSS', 'PHP', 'Laravel', 'Livewire', 'Firebase Hosting', 'MySQL', 'Git'] },
  { name: 'Data and reporting', color: 'lime', note: 'What I do every working day.', items: ['Microsoft Excel', 'Data cleaning', 'Recurring reports', 'Month-end reports', 'SFTP and FTP files'] },
  { name: 'Python and machine learning', color: 'violet', note: 'From my thesis and client work.', items: ['Python', 'Flask', 'scikit-learn', 'Text classification', 'OpenCV', 'Tesseract OCR'] },
  { name: 'IT support', color: 'sky', note: 'For about 90 people in two countries.', items: ['Hardware and software', 'AnyDesk', 'CRM systems', 'Dialers', 'Billing tools', 'Outage coordination'] },
];
