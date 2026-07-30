export type AccountTier = 'TIER_1' | 'TIER_2' | 'TIER_3';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  payflowTag: string;
  avatarUrl?: string;
  tier: AccountTier;
  bvn?: string;
  nin?: string;
  bvnVerified: boolean;
  ninVerified: boolean;
  isBiometricEnabled: boolean;
  pinHash: string;
  virtualAccountBank: string;
  virtualAccountNumber: string;
  dailyTransferLimit: number;
  monthlyTransferLimit: number;
  dailySpent: number;
  monthlySpent: number;
  status: 'ACTIVE' | 'SUSPENDED' | 'FROZEN';
  createdAt: string;
}

export interface Wallet {
  id: string;
  userId: string;
  accountNumber: string;
  currency: 'NGN' | 'USD';
  ledgerBalance: number; // Raw accounting total
  availableBalance: number; // Ledger minus pending holds
  frozenBalance: number;
  updatedAt: string;
}

export interface LedgerEntry {
  id: string;
  transactionId: string;
  accountNo: string;
  entryType: 'DEBIT' | 'CREDIT';
  amount: number;
  narration: string;
  postDate: string;
  runningBalance: number;
}

export type TransactionType =
  | 'TRANSFER_INTERNAL'
  | 'TRANSFER_BANK'
  | 'AIRTIME'
  | 'DATA'
  | 'ELECTRICITY'
  | 'CABLE_TV'
  | 'BETTING'
  | 'CARD_FUND'
  | 'WALLET_FUNDING';

export type TransactionStatus =
  | 'PENDING'
  | 'SUCCESS'
  | 'FAILED'
  | 'REVERSED'
  | 'FLAGGED_FRAUD';

export interface Transaction {
  id: string;
  reference: string;
  userId: string;
  walletId: string;
  type: TransactionType;
  amount: number;
  fee: number;
  currency: 'NGN' | 'USD';
  status: TransactionStatus;
  senderName: string;
  senderAccount: string;
  recipientName: string;
  recipientAccount: string;
  recipientBank: string;
  narration: string;
  riskScore: number;
  ipAddress: string;
  deviceId: string;
  createdAt: string;
  completedAt?: string;
}

export interface Bank {
  code: string;
  name: string;
  nibssCode: string;
  logoUrl?: string;
  isActive: boolean;
}

export interface Beneficiary {
  id: string;
  userId: string;
  accountName: string;
  accountNumber: string;
  bankCode: string;
  bankName: string;
  payflowTag?: string;
  isFavorite: boolean;
}

export interface BillerOption {
  id: string;
  category: 'AIRTIME' | 'DATA' | 'ELECTRICITY' | 'CABLE_TV' | 'BETTING';
  provider: string; // e.g. MTN, Airtel, Ikeja Electric, DSTV
  name: string;
  code: string;
  amount?: number; // for fixed packages
  discountPercent?: number;
}

export interface VirtualCard {
  id: string;
  userId: string;
  cardNumberMasked: string;
  cardHolderName: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
  type: 'VISA' | 'MASTERCARD';
  currency: 'NGN' | 'USD';
  balance: number;
  spendingLimitMonthly: number;
  isFrozen: boolean;
  billingAddress: string;
  createdAt: string;
}

export interface KYCRecord {
  id: string;
  userId: string;
  bvn?: string;
  bvnFirstName?: string;
  bvnLastName?: string;
  bvnPhone?: string;
  bvnMatchScore?: number;
  nin?: string;
  ninStatus?: 'VERIFIED' | 'FAILED' | 'PENDING';
  selfieUrl?: string;
  livenessScore?: number;
  utilityBillUrl?: string;
  addressVerified?: boolean;
  tierApproved: AccountTier;
  pepScreeningPassed: boolean;
  sanctionsPassed: boolean;
  verifiedAt?: string;
}

export interface SystemAuditLog {
  id: string;
  actorId: string;
  actorEmail: string;
  action: string;
  targetEntity: string;
  entityId: string;
  ipAddress: string;
  userAgent: string;
  details: string;
  timestamp: string;
}

export interface RiskAnalysisResult {
  riskScore: number; // 0 - 100
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  actionTaken: 'ALLOW' | 'CHALLENGE_PIN' | 'REQUIRE_OTP' | 'BLOCK';
  triggeredRules: string[];
}

export interface PRDSection {
  id: string;
  title: string;
  content: string;
  subsections?: { title: string; content: string }[];
}

export interface ArchitectureDiagramSpec {
  id: string;
  title: string;
  category: string;
  description: string;
  mermaidCode: string;
}
