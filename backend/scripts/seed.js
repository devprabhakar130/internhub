import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Internship from '../models/Internship.js';

dotenv.config();

const internships = [
  {
    jobId: 'GOOGLE-INT-001',
    companyName: 'Google',
    role: 'Software Engineering Intern',
    jobType: 'Hybrid',
    stipend: '$8,000/month',
    careerPageUrl: 'https://careers.google.com/jobs/',
    logoUrl: 'https://logo.clearbit.com/google.com'
  },
  {
    jobId: 'MSFT-INT-002',
    companyName: 'Microsoft',
    role: 'Software Development Intern',
    jobType: 'Remote',
    stipend: '$7,000/month',
    careerPageUrl: 'https://careers.microsoft.com/us/en/internships',
    logoUrl: 'https://logo.clearbit.com/microsoft.com'
  },
  {
    jobId: 'AMZN-INT-003',
    companyName: 'Amazon',
    role: 'Software Development Engineer Intern',
    jobType: 'Onsite',
    stipend: '$7,500/month',
    careerPageUrl: 'https://www.amazon.jobs/en/teams/internships',
    logoUrl: 'https://logo.clearbit.com/amazon.com'
  },
  {
    jobId: 'META-INT-004',
    companyName: 'Meta',
    role: 'Software Engineering Intern',
    jobType: 'Hybrid',
    stipend: '$8,000/month',
    careerPageUrl: 'https://www.metacareers.com/careers/internships/',
    logoUrl: 'https://logo.clearbit.com/meta.com'
  },
  {
    jobId: 'AAPL-INT-005',
    companyName: 'Apple',
    role: 'Software Engineering Intern',
    jobType: 'Onsite',
    stipend: '$7,200/month',
    careerPageUrl: 'https://www.apple.com/careers/us/students.html',
    logoUrl: 'https://logo.clearbit.com/apple.com'
  },
  {
    jobId: 'NFLX-INT-006',
    companyName: 'Netflix',
    role: 'Software Engineering Intern',
    jobType: 'Remote',
    stipend: '$8,500/month',
    careerPageUrl: 'https://jobs.netflix.com/students',
    logoUrl: 'https://logo.clearbit.com/netflix.com'
  },
  {
    jobId: 'ORCL-INT-007',
    companyName: 'Oracle',
    role: 'Software Development Intern',
    jobType: 'Hybrid',
    stipend: '$6,500/month',
    careerPageUrl: 'https://www.oracle.com/careers/college/internships/',
    logoUrl: 'https://logo.clearbit.com/oracle.com'
  },
  {
    jobId: 'IBM-INT-008',
    companyName: 'IBM',
    role: 'Software Developer Intern',
    jobType: 'Remote',
    stipend: '$6,000/month',
    careerPageUrl: 'https://www.ibm.com/careers/us-en/entry-level/',
    logoUrl: 'https://logo.clearbit.com/ibm.com'
  },
  {
    jobId: 'INTC-INT-009',
    companyName: 'Intel',
    role: 'Software Engineering Intern',
    jobType: 'Hybrid',
    stipend: '$6,800/month',
    careerPageUrl: 'https://jobs.intel.com/en/internships',
    logoUrl: 'https://logo.clearbit.com/intel.com'
  },
  {
    jobId: 'NVDA-INT-010',
    companyName: 'NVIDIA',
    role: 'Software Development Intern',
    jobType: 'Onsite',
    stipend: '$7,800/month',
    careerPageUrl: 'https://nvidia.wd5.myworkdayjobs.com/en-US/NVIDIAExternalCareerSite/jobs/',
    logoUrl: 'https://logo.clearbit.com/nvidia.com'
  },
  {
    jobId: 'ADBE-INT-011',
    companyName: 'Adobe',
    role: 'Software Engineering Intern',
    jobType: 'Hybrid',
    stipend: '$7,500/month',
    careerPageUrl: 'https://www.adobe.com/careers/university/internships.html',
    logoUrl: 'https://logo.clearbit.com/adobe.com'
  },
  {
    jobId: 'CRM-INT-012',
    companyName: 'Salesforce',
    role: 'Software Engineering Intern',
    jobType: 'Remote',
    stipend: '$7,200/month',
    careerPageUrl: 'https://www.salesforce.com/company/careers/internships/',
    logoUrl: 'https://logo.clearbit.com/salesforce.com'
  },
  {
    jobId: 'UBER-INT-013',
    companyName: 'Uber',
    role: 'Software Engineering Intern',
    jobType: 'Hybrid',
    stipend: '$8,200/month',
    careerPageUrl: 'https://www.uber.com/careers/list/',
    logoUrl: 'https://logo.clearbit.com/uber.com'
  },
  {
    jobId: 'LYFT-INT-014',
    companyName: 'Lyft',
    role: 'Software Engineering Intern',
    jobType: 'Remote',
    stipend: '$7,800/month',
    careerPageUrl: 'https://www.lyft.com/careers/early-career',
    logoUrl: 'https://logo.clearbit.com/lyft.com'
  },
  {
    jobId: 'AIRBNB-INT-015',
    companyName: 'Airbnb',
    role: 'Software Engineering Intern',
    jobType: 'Hybrid',
    stipend: '$8,300/month',
    careerPageUrl: 'https://careers.airbnb.com/positions/',
    logoUrl: 'https://logo.clearbit.com/airbnb.com'
  },
  {
    jobId: 'TWTR-INT-016',
    companyName: 'Twitter (X)',
    role: 'Software Engineering Intern',
    jobType: 'Remote',
    stipend: '$8,000/month',
    careerPageUrl: 'https://careers.twitter.com/en/careers.html',
    logoUrl: 'https://logo.clearbit.com/twitter.com'
  },
  {
    jobId: 'SNAP-INT-017',
    companyName: 'Snap Inc',
    role: 'Software Engineering Intern',
    jobType: 'Onsite',
    stipend: '$8,500/month',
    careerPageUrl: 'https://www.snap.com/en-US/jobs/',
    logoUrl: 'https://logo.clearbit.com/snap.com'
  },
  {
    jobId: 'SPOT-INT-018',
    companyName: 'Spotify',
    role: 'Software Engineering Intern',
    jobType: 'Hybrid',
    stipend: '$7,200/month',
    careerPageUrl: 'https://www.lifeatspotify.com/jobs/students',
    logoUrl: 'https://logo.clearbit.com/spotify.com'
  },
  {
    jobId: 'STK-INT-019',
    companyName: 'Stripe',
    role: 'Software Engineering Intern',
    jobType: 'Remote',
    stipend: '$9,000/month',
    careerPageUrl: 'https://stripe.com/jobs/university',
    logoUrl: 'https://logo.clearbit.com/stripe.com'
  },
  {
    jobId: 'PLTR-INT-020',
    companyName: 'Palantir',
    role: 'Software Engineering Intern',
    jobType: 'Hybrid',
    stipend: '$8,500/month',
    careerPageUrl: 'https://www.palantir.com/careers/',
    logoUrl: 'https://logo.clearbit.com/palantir.com'
  },
  {
    jobId: 'DDOG-INT-021',
    companyName: 'Datadog',
    role: 'Software Engineering Intern',
    jobType: 'Remote',
    stipend: '$7,800/month',
    careerPageUrl: 'https://www.datadoghq.com/careers/detail/',
    logoUrl: 'https://logo.clearbit.com/datadoghq.com'
  },
  {
    jobId: 'MDB-INT-022',
    companyName: 'MongoDB',
    role: 'Software Engineering Intern',
    jobType: 'Hybrid',
    stipend: '$7,500/month',
    careerPageUrl: 'https://www.mongodb.com/careers/departments/university',
    logoUrl: 'https://logo.clearbit.com/mongodb.com'
  },
  {
    jobId: 'OKTA-INT-023',
    companyName: 'Okta',
    role: 'Software Engineering Intern',
    jobType: 'Remote',
    stipend: '$7,200/month',
    careerPageUrl: 'https://www.okta.com/company/careers/',
    logoUrl: 'https://logo.clearbit.com/okta.com'
  },
  {
    jobId: 'ZM-INT-024',
    companyName: 'Zoom',
    role: 'Software Engineering Intern',
    jobType: 'Hybrid',
    stipend: '$7,000/month',
    careerPageUrl: 'https://careers.zoom.us/us/en/c/internships-jobs',
    logoUrl: 'https://logo.clearbit.com/zoom.us'
  },
  {
    jobId: 'TEAM-INT-025',
    companyName: 'Atlassian',
    role: 'Software Engineering Intern',
    jobType: 'Remote',
    stipend: '$7,800/month',
    careerPageUrl: 'https://www.atlassian.com/company/careers/university',
    logoUrl: 'https://logo.clearbit.com/atlassian.com'
  },
  {
    jobId: 'DOCU-INT-026',
    companyName: 'DocuSign',
    role: 'Software Engineering Intern',
    jobType: 'Hybrid',
    stipend: '$7,500/month',
    careerPageUrl: 'https://www.docusign.com/company/careers',
    logoUrl: 'https://logo.clearbit.com/docusign.com'
  },
  {
    jobId: 'NOW-INT-027',
    companyName: 'ServiceNow',
    role: 'Software Engineering Intern',
    jobType: 'Remote',
    stipend: '$7,200/month',
    careerPageUrl: 'https://www.servicenow.com/careers/early-career.html',
    logoUrl: 'https://logo.clearbit.com/servicenow.com'
  },
  {
    jobId: 'VMW-INT-028',
    companyName: 'VMware',
    role: 'Software Engineering Intern',
    jobType: 'Hybrid',
    stipend: '$7,000/month',
    careerPageUrl: 'https://careers.vmware.com/main/internships',
    logoUrl: 'https://logo.clearbit.com/vmware.com'
  },
  {
    jobId: 'RHT-INT-029',
    companyName: 'Red Hat',
    role: 'Software Engineering Intern',
    jobType: 'Remote',
    stipend: '$6,800/month',
    careerPageUrl: 'https://www.redhat.com/en/jobs/students',
    logoUrl: 'https://logo.clearbit.com/redhat.com'
  },
  {
    jobId: 'WDAY-INT-030',
    companyName: 'Workday',
    role: 'Software Engineering Intern',
    jobType: 'Hybrid',
    stipend: '$7,500/month',
    careerPageUrl: 'https://www.workday.com/en-us/company/careers/university-recruiting.html',
    logoUrl: 'https://logo.clearbit.com/workday.com'
  },
  {
    jobId: 'SQ-INT-031',
    companyName: 'Block (Square)',
    role: 'Software Engineering Intern',
    jobType: 'Remote',
    stipend: '$7,800/month',
    careerPageUrl: 'https://www.block.xyz/careers',
    logoUrl: 'https://logo.clearbit.com/square.com'
  },
  {
    jobId: 'SHOP-INT-032',
    companyName: 'Shopify',
    role: 'Software Engineering Intern',
    jobType: 'Remote',
    stipend: '$8,000/month',
    careerPageUrl: 'https://www.shopify.com/careers/students',
    logoUrl: 'https://logo.clearbit.com/shopify.com'
  },
  {
    jobId: 'COIN-INT-033',
    companyName: 'Coinbase',
    role: 'Software Engineering Intern',
    jobType: 'Hybrid',
    stipend: '$8,500/month',
    careerPageUrl: 'https://www.coinbase.com/careers/positions/',
    logoUrl: 'https://logo.clearbit.com/coinbase.com'
  },
  {
    jobId: 'ROKU-INT-034',
    companyName: 'Roku',
    role: 'Software Engineering Intern',
    jobType: 'Hybrid',
    stipend: '$7,200/month',
    careerPageUrl: 'https://www.roku.com/jobs',
    logoUrl: 'https://logo.clearbit.com/roku.com'
  },
  {
    jobId: 'TTD-INT-035',
    companyName: 'The Trade Desk',
    role: 'Software Engineering Intern',
    jobType: 'Remote',
    stipend: '$8,200/month',
    careerPageUrl: 'https://www.thetradedesk.com/us/en/careers',
    logoUrl: 'https://logo.clearbit.com/thetradedesk.com'
  },
  {
    jobId: 'ZEN-INT-036',
    companyName: 'Zendesk',
    role: 'Software Engineering Intern',
    jobType: 'Hybrid',
    stipend: '$7,500/month',
    careerPageUrl: 'https://www.zendesk.com/jobs/',
    logoUrl: 'https://logo.clearbit.com/zendesk.com'
  },
  {
    jobId: 'TWLO-INT-037',
    companyName: 'Twilio',
    role: 'Software Engineering Intern',
    jobType: 'Remote',
    stipend: '$8,000/month',
    careerPageUrl: 'https://www.twilio.com/company/jobs',
    logoUrl: 'https://logo.clearbit.com/twilio.com'
  },
  {
    jobId: 'ESTC-INT-038',
    companyName: 'Elastic',
    role: 'Software Engineering Intern',
    jobType: 'Remote',
    stipend: '$7,200/month',
    careerPageUrl: 'https://www.elastic.co/careers',
    logoUrl: 'https://logo.clearbit.com/elastic.co'
  },
  {
    jobId: 'CRWD-INT-039',
    companyName: 'CrowdStrike',
    role: 'Software Engineering Intern',
    jobType: 'Hybrid',
    stipend: '$7,800/month',
    careerPageUrl: 'https://www.crowdstrike.com/careers/',
    logoUrl: 'https://logo.clearbit.com/crowdstrike.com'
  },
  {
    jobId: 'SNOW-INT-040',
    companyName: 'Snowflake',
    role: 'Software Engineering Intern',
    jobType: 'Hybrid',
    stipend: '$8,500/month',
    careerPageUrl: 'https://careers.snowflake.com/us/en/',
    logoUrl: 'https://logo.clearbit.com/snowflake.com'
  }
];

const seedInternships = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected...');

    // Clear existing internships
    await Internship.deleteMany({});
    console.log('Cleared existing internships...');

    // Insert new internships
    await Internship.insertMany(internships);
    console.log(`✅ Seeded ${internships.length} internships successfully!`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedInternships();
