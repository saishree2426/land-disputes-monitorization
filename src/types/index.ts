export type DisputeSeverity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
export type DisputeType = 
  | 'Title Invalidation' 
  | 'Court Injunction' 
  | 'Bank Attachment' 
  | 'Inheritance Dispute' 
  | 'Objection Notice' 
  | 'Unauthorized Sale Warning';

export type NoticeStatus = 
  | 'NEW_ALERT' 
  | 'UNDER_REVIEW' 
  | 'LEGAL_NOTICE_DISPATCHED' 
  | 'RESOLVED' 
  | 'IGNORED';

export interface BoundingBox {
  id: string;
  label: string;
  text: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  width: number; // percentage 0-100
  height: number; // percentage 0-100
  category: 'TITLE' | 'SURVEY_NO' | 'LOCATION' | 'PARTY' | 'DEADLINE';
}

export interface DisputeNotice {
  id: string;
  title: string;
  newspaperName: string;
  publicationDate: string;
  edition: string;
  language: 'English' | 'Hindi' | 'Marathi' | 'Gujarati' | 'Tamil';
  scanImageUrl: string;
  rawOcrText: string;
  surveyNumbers: string[];
  khasraPlotNos: string[];
  location: {
    village: string;
    tehsil: string;
    district: string;
    state: string;
    pincode?: string;
    coordinates?: { lat: number; lng: number };
  };
  disputeType: DisputeType;
  severity: DisputeSeverity;
  riskScore: number; // 1-100
  claimants: string[];
  landOwners: string[];
  advocateDetails: {
    name: string;
    firm: string;
    contact: string;
    address: string;
  };
  objectionDeadlineDays: number;
  objectionExpiryDate: string;
  matchedClientIds: string[];
  status: NoticeStatus;
  ocrBoundingBoxes: BoundingBox[];
}

export interface NewspaperSubscription {
  id: string;
  name: string;
  language: string;
  region: string;
  type: 'PHYSICAL_PAPER' | 'DIGITAL_EPAPER' | 'HYBRID_TIER';
  dailyCirculation: string;
  acquisitionStatus: 'ACTIVE_INGESTION' | 'DELIVERY_PENDING' | 'OCR_PROCESSING' | 'VENDOR_DELAY';
  scannedPagesToday: number;
  noticesDetectedToday: number;
  monthlyCost: number;
  lastSyncTime: string;
  deliveryVendor: string;
  scraperHealth: number; // 0 - 100%
}

export interface LandParcel {
  id: string;
  parcelName: string;
  surveyNo: string;
  village: string;
  district: string;
  state: string;
  areaAcres: number;
  estimatedValueCr: number;
  currentStatus: 'CLEAN_TITLE' | 'DISPUTED_ALERT' | 'UNDER_DUE_DILIGENCE';
}

export interface ClientWatchlist {
  id: string;
  clientName: string;
  companyType: 'Real Estate Developer' | 'Land Arbitrage Fund' | 'Wealth Management' | 'Legal Firm';
  monitoredParcels: LandParcel[];
  riskAlertCount: number;
  alertChannels: ('EMAIL' | 'SMS' | 'WHATSAPP' | 'WEBHOOK')[];
  notificationEmails: string[];
  subscriptionPlan: 'ENTERPRISE' | 'PRO_PORTFOLIO' | 'RETAIL_WATCH';
}

export interface SystemStats {
  totalNoticesProcessed: number;
  activeAlertsCount: number;
  matchedPortfolioValueCr: number;
  connectedNewspapers: number;
  ocrAccuracyRate: number;
  avgResponseHours: number;
}
