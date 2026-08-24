import { DisputeNotice, NewspaperSubscription, ClientWatchlist, SystemStats } from '../types';

export const mockSystemStats: SystemStats = {
  totalNoticesProcessed: 14285,
  activeAlertsCount: 42,
  matchedPortfolioValueCr: 685.4,
  connectedNewspapers: 58,
  ocrAccuracyRate: 98.4,
  avgResponseHours: 1.2
};

export const mockNotices: DisputeNotice[] = [
  {
    id: 'NOTICE-2026-8891',
    title: 'PUBLIC NOTICE & CAUTION WARNING REGARDING SURVEY NO. 402/1B',
    newspaperName: 'Maharashtra Times (Pune Edition)',
    publicationDate: '2026-08-18',
    edition: 'Pune City Legal Daily',
    language: 'Marathi',
    scanImageUrl: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=1000&q=80',
    rawOcrText: `सार्वजनिक सूचना (PUBLIC CAUTION NOTICE)
तमाम लोकांस कळविण्यात येते की, जिल्हा पुणे, तालुका हवेली, मौजे बाणेर येथील सर्व्हे नं. ४०२/१ब, क्षेत्र २.४५ हेक्टर आर या जमिनीबाबत आमचे अशिल मे. अ‍ॅपेक्स रिअल्टी डेव्हलपर्स यांनी मूळ मालक श्री. रघुनाथ पांडुरंग पाटील यांच्याशी खरेदी करार केला आहे.
तथापि, सदर जमिनीवर श्री. एकनाथ तुकाराम गायकवाड यांनी मुंबई उच्च न्यायालयात वाद क्र. २४१/२०२५ अन्वये स्टे ऑर्डर (Stay Order) असल्याचा बनावट दावा केला आहे.
कोणत्याही व्यक्तीने सदर जमिनीबाबत कोणताही व्यवहार करू नये. हरकत असल्यास १४ दिवसांच्या आत खालील पत्यावर लेखी पुराव्यांसह संपर्क साधावा.
अ‍ॅड. एस. के. देशपांडे, उच्च न्यायालय वकील, पुणे.`,
    surveyNumbers: ['402/1B', '402/1A', 'Gat No. 182'],
    khasraPlotNos: ['Plot 14-B', 'Sector 8'],
    location: {
      village: 'Baner',
      tehsil: 'Haveli',
      district: 'Pune',
      state: 'Maharashtra',
      pincode: '411045',
      coordinates: { lat: 18.559, lng: 73.7868 }
    },
    disputeType: 'Title Invalidation',
    severity: 'CRITICAL',
    riskScore: 92,
    claimants: ['Eknath Tukaram Gaikwad', 'Apex Land Syndicate'],
    landOwners: ['Raghunath Pandurang Patil'],
    advocateDetails: {
      name: 'Adv. S. K. Deshpande',
      firm: 'Deshpande & Partners Legal Associates',
      contact: '+91 98220 11982',
      address: 'Suite 401, FC Road Legal Chambers, Shivajinagar, Pune'
    },
    objectionDeadlineDays: 14,
    objectionExpiryDate: '2026-09-01',
    matchedClientIds: ['CLIENT-001', 'CLIENT-003'],
    status: 'NEW_ALERT',
    ocrBoundingBoxes: [
      { id: 'box-1', label: 'Headline', text: 'PUBLIC CAUTION NOTICE', x: 8, y: 6, width: 84, height: 10, category: 'TITLE' },
      { id: 'box-2', label: 'Survey Parcel', text: 'सर्व्हे नं. ४०२/१ब (Survey 402/1B)', x: 12, y: 22, width: 76, height: 14, category: 'SURVEY_NO' },
      { id: 'box-3', label: 'Location Details', text: 'जिल्हा पुणे, तालुका हवेली, मौजे बाणेर', x: 12, y: 40, width: 76, height: 12, category: 'LOCATION' },
      { id: 'box-4', label: 'Claimants & Parties', text: 'श्री. एकनाथ तुकाराम गायकवाड vs मे. अ‍ॅपेक्स रिअल्टी', x: 10, y: 55, width: 80, height: 15, category: 'PARTY' },
      { id: 'box-5', label: 'Legal Deadline', text: 'हरकत असल्यास १४ दिवसांच्या आत (14 Days)', x: 15, y: 74, width: 70, height: 12, category: 'DEADLINE' }
    ]
  },
  {
    id: 'NOTICE-2026-8892',
    title: 'BANK ATTACHMENT & MORTGAGE RECOVERY NOTICE - KHASRA NO. 882/3',
    newspaperName: 'The Times of India (Delhi NCR Edition)',
    publicationDate: '2026-08-18',
    edition: 'National Legal & Corporate Notices',
    language: 'English',
    scanImageUrl: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1000&q=80',
    rawOcrText: `NOTICE UNDER SARFAESI ACT 2002 (SEC 13(4))
Notice is hereby given that National Commercial Bank has taken symbolic possession of property bearing Khasra No. 882/3, Measuring 3.5 Acres, Sector 128, Noida Expressway, District Gautam Buddha Nagar, UP.
Mortgagor: Zenith Infra Projects Pvt Ltd & Sh. Rameshwar Gupta.
Total Outstanding Demand: INR 48,50,00,000/- (Forty Eight Crores Fifty Lakhs Only).
The Public is hereby cautioned against dealing with the said property. Any dealing will be subject to the charge of National Commercial Bank.
Authorized Officer, National Commercial Bank. Dated 18th August 2026.`,
    surveyNumbers: ['Khasra 882/3', 'Khasra 882/4'],
    khasraPlotNos: ['Khasra 882/3', 'Plot B-12'],
    location: {
      village: 'Shahpur',
      tehsil: 'Dadri',
      district: 'Gautam Buddha Nagar (Noida)',
      state: 'Uttar Pradesh',
      pincode: '201304',
      coordinates: { lat: 28.5355, lng: 77.391 }
    },
    disputeType: 'Bank Attachment',
    severity: 'HIGH',
    riskScore: 88,
    claimants: ['National Commercial Bank (Secured Creditor)'],
    landOwners: ['Zenith Infra Projects Pvt Ltd', 'Rameshwar Gupta'],
    advocateDetails: {
      name: 'P. V. Harish & Associates',
      firm: 'Banking Recovery Legal Cell',
      contact: '+91 11 4982 9900',
      address: 'Barakhamba Road, Connaught Place, New Delhi'
    },
    objectionDeadlineDays: 30,
    objectionExpiryDate: '2026-09-17',
    matchedClientIds: ['CLIENT-002'],
    status: 'NEW_ALERT',
    ocrBoundingBoxes: [
      { id: 'box-201', label: 'Headline', text: 'SARFAESI SEC 13(4) ATTACHMENT', x: 6, y: 5, width: 88, height: 12, category: 'TITLE' },
      { id: 'box-202', label: 'Land Parcel', text: 'Khasra No. 882/3, 3.5 Acres', x: 10, y: 22, width: 80, height: 14, category: 'SURVEY_NO' },
      { id: 'box-203', label: 'Location', text: 'Sector 128 Noida Expressway, Gautam Buddha Nagar', x: 10, y: 40, width: 80, height: 12, category: 'LOCATION' },
      { id: 'box-204', label: 'Defaulter / Owner', text: 'Zenith Infra Projects Pvt Ltd', x: 8, y: 56, width: 84, height: 14, category: 'PARTY' },
      { id: 'box-205', label: 'Objection Term', text: '30 Days DRT Appeal Window', x: 12, y: 75, width: 76, height: 12, category: 'DEADLINE' }
    ]
  },
  {
    id: 'NOTICE-2026-8893',
    title: 'INJUNCTION NOTICE: ANCESTRAL PROPERTY CLAIM - SY NO. 114/A',
    newspaperName: 'Deccan Herald (Bengaluru Urban)',
    publicationDate: '2026-08-17',
    edition: 'Bengaluru Legal Supplement',
    language: 'English',
    scanImageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1000&q=80',
    rawOcrText: `PUBLIC NOTICE BEFORE CITY CIVIL COURT BENGALURU
O.S. No. 5421/2026 - Smt. Lakshmi Reddiyar vs. Sri. V. Muniyappa & Developers.
Take notice that Smt. Lakshmi Reddiyar has filed a partition suit claiming 1/4th undivided share in land bearing Sy. No. 114/A & 114/B, Whitefield Hobli, Bengaluru East Taluk.
Temporary Injunction application pending. General public and prospective buyers of 'Veritas Cyber Heights' are hereby notified not to enter into sale agreements.
Adv. K. R. Nambiar, High Court of Karnataka Chambers.`,
    surveyNumbers: ['Sy No. 114/A', 'Sy No. 114/B'],
    khasraPlotNos: ['Plot 45', 'Phase 2 Tech Park'],
    location: {
      village: 'Whitefield',
      tehsil: 'Bengaluru East',
      district: 'Bengaluru Urban',
      state: 'Karnataka',
      pincode: '560066',
      coordinates: { lat: 12.9698, lng: 77.7499 }
    },
    disputeType: 'Inheritance Dispute',
    severity: 'MEDIUM',
    riskScore: 74,
    claimants: ['Smt. Lakshmi Reddiyar (Co-sharer)'],
    landOwners: ['Sri. V. Muniyappa', 'Horizon Estate Holdings'],
    advocateDetails: {
      name: 'Adv. K. R. Nambiar',
      firm: 'Nambiar & Associates Advocates',
      contact: '+91 80 2234 8812',
      address: 'Infantry Road Legal Complex, Bengaluru'
    },
    objectionDeadlineDays: 21,
    objectionExpiryDate: '2026-09-07',
    matchedClientIds: ['CLIENT-001', 'CLIENT-004'],
    status: 'UNDER_REVIEW',
    ocrBoundingBoxes: [
      { id: 'box-301', label: 'Headline', text: 'INJUNCTION NOTICE CITY CIVIL COURT', x: 10, y: 8, width: 80, height: 10, category: 'TITLE' },
      { id: 'box-302', label: 'Survey No', text: 'Sy. No. 114/A & 114/B Whitefield', x: 12, y: 24, width: 76, height: 14, category: 'SURVEY_NO' },
      { id: 'box-303', label: 'Claimant', text: 'Smt. Lakshmi Reddiyar (Partition Suit)', x: 10, y: 44, width: 80, height: 15, category: 'PARTY' },
      { id: 'box-304', label: 'Notice Expiry', text: 'File Written Objections in 21 Days', x: 14, y: 72, width: 72, height: 12, category: 'DEADLINE' }
    ]
  },
  {
    id: 'NOTICE-2026-8894',
    title: 'TITLE CLEARANCE OBJECTION NOTICE - KHATA NO. 441, GURUGRAM',
    newspaperName: 'Dainik Jagran (Gurugram Edition)',
    publicationDate: '2026-08-17',
    edition: 'NCR Legal Classifieds',
    language: 'Hindi',
    scanImageUrl: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1000&q=80',
    rawOcrText: `सार्वजनिक सूचना (TITLE CLEARANCE OBJECTION)
सर्वसाधारण को सूचित किया जाता है कि मौजा गोल्फ कोर्स एक्सटेंशन रोड, गुरुग्राम स्थित भूमि खाता सं. 441, खसरा सं. 102/2, कुल क्षेत्रफल 5 एकड़ के स्वत्व (Title) की जांच की जा रही है।
यदि किसी व्यक्ति, संस्था या बैंक का उक्त भूमि पर कोई अधिकार, रहन (Mortgage), वसीयत या न्यायालयी विवाद हो, तो वह 15 दिवस के भीतर अपने मूल दस्तावेजों के साथ आपत्ति दर्ज कराए।
अन्यथा भूमि को बेदाग (Clear Title) मानकर रजिस्ट्री पूर्ण कर दी जाएगी।
एडवोकेट राजेश यादव, जिला अदालत गुरुग्राम।`,
    surveyNumbers: ['Khasra 102/2', 'Khata No. 441'],
    khasraPlotNos: ['Sector 65 Parcel'],
    location: {
      village: 'Badshahpur',
      tehsil: 'Gurugram',
      district: 'Gurugram',
      state: 'Haryana',
      pincode: '122101',
      coordinates: { lat: 28.4042, lng: 77.0605 }
    },
    disputeType: 'Objection Notice',
    severity: 'LOW',
    riskScore: 45,
    claimants: ['Public Title Search Call'],
    landOwners: ['Sovereign Land Infra Pvt Ltd'],
    advocateDetails: {
      name: 'Adv. Rajesh Yadav',
      firm: 'Yadav Legal Chambers',
      contact: '+91 98112 00491',
      address: 'Chamber 104, District Court Complex, Gurugram'
    },
    objectionDeadlineDays: 15,
    objectionExpiryDate: '2026-09-01',
    matchedClientIds: ['CLIENT-002'],
    status: 'LEGAL_NOTICE_DISPATCHED',
    ocrBoundingBoxes: [
      { id: 'box-401', label: 'Title Notice', text: 'TITLE CLEARANCE OBJECTION', x: 8, y: 6, width: 84, height: 10, category: 'TITLE' },
      { id: 'box-402', label: 'Land Record', text: 'खाता सं. 441, खसरा सं. 102/2', x: 12, y: 22, width: 76, height: 14, category: 'SURVEY_NO' },
      { id: 'box-403', label: 'Location', text: 'गोल्फ कोर्स एक्सटेंशन रोड, गुरुग्राम', x: 10, y: 40, width: 80, height: 12, category: 'LOCATION' },
      { id: 'box-404', label: 'Objection Window', text: '15 दिवस के भीतर आपत्ति', x: 15, y: 70, width: 70, height: 12, category: 'DEADLINE' }
    ]
  }
];

export const mockSubscriptions: NewspaperSubscription[] = [
  {
    id: 'SUB-001',
    name: 'Maharashtra Times (All Editions)',
    language: 'Marathi',
    region: 'Western India (Pune, Mumbai, Nashik)',
    type: 'HYBRID_TIER',
    dailyCirculation: '1,250,000 Copies',
    acquisitionStatus: 'ACTIVE_INGESTION',
    scannedPagesToday: 420,
    noticesDetectedToday: 18,
    monthlyCost: 24500,
    lastSyncTime: '10 mins ago',
    deliveryVendor: 'Western Press Vendor Logistics',
    scraperHealth: 99.2
  },
  {
    id: 'SUB-002',
    name: 'The Times of India (NCR & Metro)',
    language: 'English',
    region: 'National (Delhi NCR, Bengaluru, Mumbai)',
    type: 'DIGITAL_EPAPER',
    dailyCirculation: '2,800,000 Copies',
    acquisitionStatus: 'ACTIVE_INGESTION',
    scannedPagesToday: 680,
    noticesDetectedToday: 24,
    monthlyCost: 38000,
    lastSyncTime: '4 mins ago',
    deliveryVendor: 'ePaper API Crawler Stream v4',
    scraperHealth: 100.0
  },
  {
    id: 'SUB-003',
    name: 'Dainik Jagran & Regional Patrika',
    language: 'Hindi',
    region: 'North India (UP, Haryana, MP, Rajasthan)',
    type: 'PHYSICAL_PAPER',
    dailyCirculation: '3,400,000 Copies',
    acquisitionStatus: 'OCR_PROCESSING',
    scannedPagesToday: 510,
    noticesDetectedToday: 15,
    monthlyCost: 29000,
    lastSyncTime: '22 mins ago',
    deliveryVendor: 'Capital Scanner Network Hub',
    scraperHealth: 94.8
  },
  {
    id: 'SUB-004',
    name: 'Deccan Herald & Prajavani',
    language: 'English / Kannada',
    region: 'South India (Karnataka, Tamil Nadu)',
    type: 'HYBRID_TIER',
    dailyCirculation: '950,000 Copies',
    acquisitionStatus: 'ACTIVE_INGESTION',
    scannedPagesToday: 310,
    noticesDetectedToday: 9,
    monthlyCost: 21000,
    lastSyncTime: '15 mins ago',
    deliveryVendor: 'Deccan Media Syndication',
    scraperHealth: 97.5
  },
  {
    id: 'SUB-005',
    name: 'Sandesh & Gujarat Samachar',
    language: 'Gujarati',
    region: 'Gujarat & Daman',
    type: 'DIGITAL_EPAPER',
    dailyCirculation: '1,100,000 Copies',
    acquisitionStatus: 'VENDOR_DELAY',
    scannedPagesToday: 180,
    noticesDetectedToday: 4,
    monthlyCost: 18500,
    lastSyncTime: '2 hours ago',
    deliveryVendor: 'Gujarat ePaper Scraper Node 2',
    scraperHealth: 82.0
  }
];

export const mockClientWatchlists: ClientWatchlist[] = [
  {
    id: 'CLIENT-001',
    clientName: 'Apex Realty Developers Ltd.',
    companyType: 'Real Estate Developer',
    subscriptionPlan: 'ENTERPRISE',
    riskAlertCount: 3,
    alertChannels: ['EMAIL', 'WHATSAPP', 'WEBHOOK'],
    notificationEmails: ['legal@apexrealty.com', 'land-bank@apexrealty.com'],
    monitoredParcels: [
      {
        id: 'P-101',
        parcelName: 'Baner Mega Township Site',
        surveyNo: '402/1B',
        village: 'Baner',
        district: 'Pune',
        state: 'Maharashtra',
        areaAcres: 14.5,
        estimatedValueCr: 185.0,
        currentStatus: 'DISPUTED_ALERT'
      },
      {
        id: 'P-102',
        parcelName: 'Hinjawadi IT Corridor Hub',
        surveyNo: '182/3',
        village: 'Hinjawadi',
        district: 'Pune',
        state: 'Maharashtra',
        areaAcres: 8.2,
        estimatedValueCr: 95.0,
        currentStatus: 'CLEAN_TITLE'
      }
    ]
  },
  {
    id: 'CLIENT-002',
    clientName: 'Sovereign Land & Infrastructure Fund',
    companyType: 'Land Arbitrage Fund',
    subscriptionPlan: 'ENTERPRISE',
    riskAlertCount: 2,
    alertChannels: ['EMAIL', 'SMS', 'WEBHOOK'],
    notificationEmails: ['deals@sovereignland.io', 'compliance@sovereignland.io'],
    monitoredParcels: [
      {
        id: 'P-201',
        parcelName: 'Noida Expressway Logistics Zone',
        surveyNo: 'Khasra 882/3',
        village: 'Shahpur',
        district: 'Gautam Buddha Nagar (Noida)',
        state: 'Uttar Pradesh',
        areaAcres: 22.0,
        estimatedValueCr: 240.0,
        currentStatus: 'DISPUTED_ALERT'
      },
      {
        id: 'P-202',
        parcelName: 'Gurugram Sector 65 Commercial',
        surveyNo: 'Khasra 102/2',
        village: 'Badshahpur',
        district: 'Gurugram',
        state: 'Haryana',
        areaAcres: 5.0,
        estimatedValueCr: 120.0,
        currentStatus: 'UNDER_DUE_DILIGENCE'
      }
    ]
  },
  {
    id: 'CLIENT-003',
    clientName: 'Veritas Legal Chambers & Land Counsel',
    companyType: 'Legal Firm',
    subscriptionPlan: 'PRO_PORTFOLIO',
    riskAlertCount: 1,
    alertChannels: ['EMAIL', 'WHATSAPP'],
    notificationEmails: ['partners@veritaslegal.in'],
    monitoredParcels: [
      {
        id: 'P-301',
        parcelName: 'Baner Plot Dispute Watch',
        surveyNo: '402/1B',
        village: 'Baner',
        district: 'Pune',
        state: 'Maharashtra',
        areaAcres: 2.45,
        estimatedValueCr: 45.4,
        currentStatus: 'DISPUTED_ALERT'
      }
    ]
  },
  {
    id: 'CLIENT-004',
    clientName: 'Horizon Estate Holdings',
    companyType: 'Wealth Management',
    subscriptionPlan: 'PRO_PORTFOLIO',
    riskAlertCount: 1,
    alertChannels: ['EMAIL', 'SMS'],
    notificationEmails: ['investment-ops@horizonestates.com'],
    monitoredParcels: [
      {
        id: 'P-401',
        parcelName: 'Whitefield Cyber Heights Plot',
        surveyNo: 'Sy No. 114/A',
        village: 'Whitefield',
        district: 'Bengaluru Urban',
        state: 'Karnataka',
        areaAcres: 6.0,
        estimatedValueCr: 88.0,
        currentStatus: 'DISPUTED_ALERT'
      }
    ]
  }
];
