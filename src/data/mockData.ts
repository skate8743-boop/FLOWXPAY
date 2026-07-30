import {
  UserProfile,
  Wallet,
  Bank,
  Transaction,
  BillerOption,
  VirtualCard,
  Beneficiary,
  SystemAuditLog,
  KYCRecord,
  PRDSection,
  ArchitectureDiagramSpec,
} from '../types';

export const NIGERIAN_BANKS: Bank[] = [
  { code: '058', name: 'GTBank (Guaranty Trust Bank)', nibssCode: '000013', isActive: true },
  { code: '057', name: 'Zenith Bank', nibssCode: '000015', isActive: true },
  { code: '044', name: 'Access Bank', nibssCode: '000005', isActive: true },
  { code: '033', name: 'United Bank for Africa (UBA)', nibssCode: '000004', isActive: true },
  { code: '011', name: 'First Bank of Nigeria', nibssCode: '000016', isActive: true },
  { code: '50211', name: 'Kuda Microfinance Bank', nibssCode: '090267', isActive: true },
  { code: '50515', name: 'Moniepoint Microfinance Bank', nibssCode: '090391', isActive: true },
  { code: '999991', name: 'OPay Digital Services', nibssCode: '100004', isActive: true },
  { code: '999992', name: 'PalmPay Limited', nibssCode: '100033', isActive: true },
  { code: '035', name: 'Wema Bank (ALAT)', nibssCode: '000017', isActive: true },
  { code: '214', name: 'FCMB (First City Monument Bank)', nibssCode: '000003', isActive: true },
  { code: '070', name: 'Fidelity Bank', nibssCode: '000007', isActive: true },
  { code: '221', name: 'Stanbic IBTC Bank', nibssCode: '000012', isActive: true },
];

export const INITIAL_USER: UserProfile = {
  id: 'usr_pf_8839201',
  fullName: 'Chinedu Emmanuel Okonkwo',
  email: 'chinedu.o@payflowx.com',
  phoneNumber: '+2348031234567',
  payflowTag: 'chinedu_pay',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  tier: 'TIER_2',
  bvn: '22345678901',
  nin: '98765432109',
  bvnVerified: true,
  ninVerified: true,
  isBiometricEnabled: true,
  pinHash: '1234', // Simulated PIN for quick entry
  virtualAccountBank: 'Moniepoint Microfinance Bank',
  virtualAccountNumber: '8031234567',
  dailyTransferLimit: 200000,
  monthlyTransferLimit: 3000000,
  dailySpent: 25000,
  monthlySpent: 420000,
  status: 'ACTIVE',
  createdAt: '2026-01-15T10:00:00Z',
};

export const INITIAL_WALLET: Wallet = {
  id: 'wal_pf_992012',
  userId: 'usr_pf_8839201',
  accountNumber: '8031234567',
  currency: 'NGN',
  ledgerBalance: 184500.50,
  availableBalance: 184500.50,
  frozenBalance: 0,
  updatedAt: new Date().toISOString(),
};

export const INITIAL_BENEFICIARIES: Beneficiary[] = [
  {
    id: 'ben_1',
    userId: 'usr_pf_8839201',
    accountName: 'Amina Yusuf Ibrahim',
    accountNumber: '0123456789',
    bankCode: '058',
    bankName: 'GTBank',
    isFavorite: true,
  },
  {
    id: 'ben_2',
    userId: 'usr_pf_8839201',
    accountName: 'Babajide Femi Taylor',
    accountNumber: '2019882736',
    bankCode: '044',
    bankName: 'Access Bank',
    payflowTag: 'jide_taylor',
    isFavorite: true,
  },
  {
    id: 'ben_3',
    userId: 'usr_pf_8839201',
    accountName: 'Ngozi Chukwu',
    accountNumber: '5021190283',
    bankCode: '50211',
    bankName: 'Kuda Microfinance Bank',
    isFavorite: false,
  },
];

export const INITIAL_BILLERS: BillerOption[] = [
  { id: 'bil_mtn_air', category: 'AIRTIME', provider: 'MTN', name: 'MTN Airtime Top-Up', code: 'MTN_AIR', discountPercent: 2 },
  { id: 'bil_airtel_air', category: 'AIRTIME', provider: 'Airtel', name: 'Airtel Airtime Top-Up', code: 'AIR_AIR', discountPercent: 2 },
  { id: 'bil_glo_air', category: 'AIRTIME', provider: 'Glo', name: 'Glo Mobile Airtime', code: 'GLO_AIR', discountPercent: 3 },
  { id: 'bil_9m_air', category: 'AIRTIME', provider: '9mobile', name: '9mobile Airtime', code: '9M_AIR', discountPercent: 2 },
  
  { id: 'bil_mtn_d1', category: 'DATA', provider: 'MTN', name: 'MTN 1.5GB Monthly Plan (₦1,000)', code: 'MTN_1.5GB', amount: 1000 },
  { id: 'bil_mtn_d2', category: 'DATA', provider: 'MTN', name: 'MTN 4.5GB Monthly Plan (₦2,000)', code: 'MTN_4.5GB', amount: 2000 },
  { id: 'bil_mtn_d3', category: 'DATA', provider: 'MTN', name: 'MTN 10GB Monthly Plan (₦3,500)', code: 'MTN_10GB', amount: 3500 },
  { id: 'bil_air_d1', category: 'DATA', provider: 'Airtel', name: 'Airtel 2GB Monthly Plan (₦1,200)', code: 'AIR_2GB', amount: 1200 },
  { id: 'bil_air_d2', category: 'DATA', provider: 'Airtel', name: 'Airtel 7GB Monthly Plan (₦2,500)', code: 'AIR_7GB', amount: 2500 },

  { id: 'bil_ik_elec', category: 'ELECTRICITY', provider: 'Ikeja Electric (IKEDC)', name: 'Ikeja Electric Prepaid/Postpaid', code: 'IKEDC' },
  { id: 'bil_eko_elec', category: 'ELECTRICITY', provider: 'Eko Electricity (EKEDC)', name: 'Eko Electricity Prepaid/Postpaid', code: 'EKEDC' },
  { id: 'bil_aedc_elec', category: 'ELECTRICITY', provider: 'Abuja Electricity (AEDC)', name: 'Abuja Electricity Disco', code: 'AEDC' },

  { id: 'bil_dstv', category: 'CABLE_TV', provider: 'DSTV', name: 'DSTV Subscription (Compact/Premium/Yanga)', code: 'DSTV' },
  { id: 'bil_gotv', category: 'CABLE_TV', provider: 'GOTV', name: 'GOTV Package (Supa/Max/Jolli)', code: 'GOTV' },
  { id: 'bil_startimes', category: 'CABLE_TV', provider: 'StarTimes', name: 'StarTimes Antenna/Dish Subscription', code: 'STARTIMES' },

  { id: 'bil_bet9ja', category: 'BETTING', provider: 'Bet9ja', name: 'Bet9ja Wallet Top-Up', code: 'BET9JA' },
  { id: 'bil_1xbet', category: 'BETTING', provider: '1xBet', name: '1xBet Account Funding', code: '1XBET' },
  { id: 'bil_sportybet', category: 'BETTING', provider: 'SportyBet', name: 'SportyBet Wallet Funding', code: 'SPORTYBET' },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx_001',
    reference: 'PFX-20260729-881920',
    userId: 'usr_pf_8839201',
    walletId: 'wal_pf_992012',
    type: 'TRANSFER_BANK',
    amount: 15000,
    fee: 10,
    currency: 'NGN',
    status: 'SUCCESS',
    senderName: 'Chinedu Emmanuel Okonkwo',
    senderAccount: '8031234567',
    recipientName: 'Amina Yusuf Ibrahim',
    recipientAccount: '0123456789',
    recipientBank: 'GTBank',
    narration: 'Payment for groceries and household items',
    riskScore: 8,
    ipAddress: '102.89.23.11',
    deviceId: 'android_samsung_s24_f98',
    createdAt: '2026-07-29T18:40:00Z',
    completedAt: '2026-07-29T18:40:02Z',
  },
  {
    id: 'tx_002',
    reference: 'PFX-20260729-112034',
    userId: 'usr_pf_8839201',
    walletId: 'wal_pf_992012',
    type: 'AIRTIME',
    amount: 2000,
    fee: 0,
    currency: 'NGN',
    status: 'SUCCESS',
    senderName: 'Chinedu Emmanuel Okonkwo',
    senderAccount: '8031234567',
    recipientName: 'MTN Airtime (+2348031234567)',
    recipientAccount: '08031234567',
    recipientBank: 'MTN',
    narration: 'MTN 2000 Airtime Purchase with 2% cashback',
    riskScore: 2,
    ipAddress: '102.89.23.11',
    deviceId: 'android_samsung_s24_f98',
    createdAt: '2026-07-29T14:15:00Z',
    completedAt: '2026-07-29T14:15:01Z',
  },
  {
    id: 'tx_003',
    reference: 'PFX-20260728-990123',
    userId: 'usr_pf_8839201',
    walletId: 'wal_pf_992012',
    type: 'WALLET_FUNDING',
    amount: 100000,
    fee: 0,
    currency: 'NGN',
    status: 'SUCCESS',
    senderName: 'Moniepoint Virtual Transfer (External)',
    senderAccount: '3029182736',
    recipientName: 'Chinedu Emmanuel Okonkwo',
    recipientAccount: '8031234567',
    recipientBank: 'PayFlowX / Moniepoint MFB',
    narration: 'Inward Virtual Account Deposit via NIBSS Instant Payments',
    riskScore: 5,
    ipAddress: '197.210.44.82',
    deviceId: 'nibss_gateway_ip',
    createdAt: '2026-07-28T09:30:00Z',
    completedAt: '2026-07-28T09:30:01Z',
  },
  {
    id: 'tx_004',
    reference: 'PFX-20260727-440182',
    userId: 'usr_pf_8839201',
    walletId: 'wal_pf_992012',
    type: 'ELECTRICITY',
    amount: 8000,
    fee: 100,
    currency: 'NGN',
    status: 'SUCCESS',
    senderName: 'Chinedu Emmanuel Okonkwo',
    senderAccount: '8031234567',
    recipientName: 'Ikeja Electric (Meter #4509182736)',
    recipientAccount: '4509182736',
    recipientBank: 'IKEDC',
    narration: 'Prepaid Token: 4910-8273-1092-8821-0012 (64.2 kWh)',
    riskScore: 4,
    ipAddress: '102.89.23.11',
    deviceId: 'android_samsung_s24_f98',
    createdAt: '2026-07-27T11:20:00Z',
    completedAt: '2026-07-27T11:20:03Z',
  },
];

export const INITIAL_CARDS: VirtualCard[] = [
  {
    id: 'card_ngn_01',
    userId: 'usr_pf_8839201',
    cardNumberMasked: '5399 •••• •••• 8821',
    cardHolderName: 'CHINEDU E OKONKWO',
    expiryMonth: '08',
    expiryYear: '2029',
    cvv: '821',
    type: 'MASTERCARD',
    currency: 'NGN',
    balance: 50000,
    spendingLimitMonthly: 500000,
    isFrozen: false,
    billingAddress: 'Plot 12, Admiralty Way, Lekki Phase 1, Lagos, Nigeria',
    createdAt: '2026-02-10T12:00:00Z',
  },
  {
    id: 'card_usd_02',
    userId: 'usr_pf_8839201',
    cardNumberMasked: '4111 •••• •••• 9012',
    cardHolderName: 'CHINEDU E OKONKWO',
    expiryMonth: '11',
    expiryYear: '2028',
    cvv: '409',
    type: 'VISA',
    currency: 'USD',
    balance: 150.00,
    spendingLimitMonthly: 2000,
    isFrozen: false,
    billingAddress: 'Plot 12, Admiralty Way, Lekki Phase 1, Lagos, Nigeria',
    createdAt: '2026-03-01T15:30:00Z',
  }
];

export const INITIAL_KYC_RECORD: KYCRecord = {
  id: 'kyc_99012',
  userId: 'usr_pf_8839201',
  bvn: '22345678901',
  bvnFirstName: 'Chinedu',
  bvnLastName: 'Okonkwo',
  bvnPhone: '+2348031234567',
  bvnMatchScore: 98,
  nin: '98765432109',
  ninStatus: 'VERIFIED',
  selfieUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  livenessScore: 99,
  addressVerified: true,
  tierApproved: 'TIER_2',
  pepScreeningPassed: true,
  sanctionsPassed: true,
  verifiedAt: '2026-01-16T14:00:00Z',
};

export const INITIAL_AUDIT_LOGS: SystemAuditLog[] = [
  {
    id: 'aud_101',
    actorId: 'usr_pf_8839201',
    actorEmail: 'chinedu.o@payflowx.com',
    action: 'TRANSFER_OUTWARD_EXECUTED',
    targetEntity: 'TRANSACTION',
    entityId: 'tx_001',
    ipAddress: '102.89.23.11',
    userAgent: 'PayFlowX-Mobile/2.4.1 (Android 14)',
    details: 'Transfer of ₦15,000 to GTBank (0123456789) cleared risk engine (score 8/100). Ledger posted double-entry debit.',
    timestamp: '2026-07-29T18:40:02Z',
  },
  {
    id: 'aud_102',
    actorId: 'usr_pf_8839201',
    actorEmail: 'chinedu.o@payflowx.com',
    action: 'BIOMETRIC_LOGIN_SUCCESS',
    targetEntity: 'SESSION',
    entityId: 'sess_99201',
    ipAddress: '102.89.23.11',
    userAgent: 'PayFlowX-Mobile/2.4.1 (Android 14)',
    details: 'Biometric hardware token matched device keystore fingerprint.',
    timestamp: '2026-07-29T18:38:10Z',
  },
  {
    id: 'aud_103',
    actorId: 'sys_nibss_engine',
    actorEmail: 'system@payflowx.com',
    action: 'NIP_WEBHOOK_CREDIT_RECEIVED',
    targetEntity: 'WALLET',
    entityId: 'wal_pf_992012',
    ipAddress: '197.210.44.82',
    userAgent: 'NIBSS-NIP-Inward/v3.0',
    details: 'Inward NIP deposit of ₦100,000 via Moniepoint virtual account. Ledger credited ₦100,000.',
    timestamp: '2026-07-28T09:30:01Z',
  },
];

export const PRD_SECTIONS: PRDSection[] = [
  {
    id: 'vision',
    title: '1. Vision & Core Objectives',
    content: `PayFlowX is designed as Nigeria’s premier high-throughput, bank-grade digital financial infrastructure and consumer mobile wallet platform. Built on sub-second transaction routing, double-entry immutable ledger accounting, and AI-driven anti-fraud risk scoring, PayFlowX bridges instant peer-to-peer transfers, NIBSS Instant Payment (NIP) settlements, virtual account generation, card issuance, and automated utility bill payments under a unified, ultra-secure architecture.`,
    subsections: [
      {
        title: 'Core Objectives',
        content: `• 99.999% SLA Uptime with multi-region active-active cloud failover.
• Sub-100ms internal wallet-to-wallet transactions and sub-2s NIBSS NIP bank transfer settlement.
• Zero-loss ledger integrity powered by strict double-entry accounting invariants (CR = DR).
• Tiered KYC compliance adhering strictly to Central Bank of Nigeria (CBN) and NFIU Anti-Money Laundering (AML/CFT) regulations.
• Real-time velocity checking and device fingerprint fraud detection preventing fraud losses below 0.001% of Gross Transaction Value (GTV).`
      }
    ]
  },
  {
    id: 'business_model',
    title: '2. Business Model & Revenue Streams',
    content: `PayFlowX operates a diversified fintech monetization model spanning transaction interchange, bill payment commissions, float yield, and virtual card issuance fees.`,
    subsections: [
      {
        title: 'Primary Revenue Channels',
        content: `1. NIP Transfer Fees: Flat ₦10 - ₦25 fee on outward interbank transfers above ₦5,000 (compliant with CBN fee caps).
2. Telecom & Utility Commission: 1.5% - 3.0% commission margins on Airtime, Data, Electricity, and Cable TV bill payments.
3. Virtual Card Fees: $2 one-time issuance fee + 1.5% cross-border FX markup on USD card transactions.
4. Merchant POS & QR Settlement: 0.5% capped at ₦1,000 per QR/POS transaction.
5. Float Interest Yield: Short-term treasury yields on overnight float liquidity placed with CBN licensed settlement banks.`
      }
    ]
  },
  {
    id: 'user_personas',
    title: '3. Target Users & Personas',
    content: `PayFlowX caters to urban professionals, Gen-Z digital natives, informal traders, and micro-entrepreneurs requiring zero-downtime transfers in Nigeria.`,
    subsections: [
      {
        title: 'Persona 1: Tunde (Lekki Tech Professional)',
        content: `Needs fast, zero-failed transfers, USD virtual card for AWS & Spotify, instant bill payments, and biometric pin-free login.`
      },
      {
        title: 'Persona 2: Grace (Balogun Market Trader)',
        content: `Needs instant account funding via dedicated Moniepoint virtual account number, SMS receipt generation, high daily transfer limits (Tier 3 ₦5M+), and reliable offline fallback.`
      }
    ]
  },
  {
    id: 'functional_reqs',
    title: '4. Functional Requirements',
    content: `Comprehensive listing of core wallet capabilities, transfer mechanics, bill payments, and KYC compliance modules.`,
    subsections: [
      {
        title: 'FR-1: Authentication & Security',
        content: `• Multi-factor authentication via JWT with 15-min access token & 30-day encrypted refresh token.
• 4-digit Transaction PIN protected by argon2id hashing.
• Biometric (FaceID / Fingerprint) device hardware keystore attestation.`
      },
      {
        title: 'FR-2: Ledger & Double-Entry Wallet',
        content: `• Isolated Ledger table where every wallet debit must match a system credit account (Settlement Clearing Account).
• Pre-transaction balance locks preventing negative balances or race conditions under concurrent API calls.`
      },
      {
        title: 'FR-3: KYC Compliance (Tiers 1, 2, 3)',
        content: `• Tier 1: Phone + Name -> ₦50,000 daily limit, ₦300,000 max cumulative balance.
• Tier 2: BVN Instant Lookup + Match Score -> ₦200,000 daily limit, ₦500,000 balance limit.
• Tier 3: NIN Verification + Liveness Selfie + Proof of Address -> ₦5,000,000 daily limit, unlimited balance.`
      }
    ]
  },
  {
    id: 'non_functional',
    title: '5. Non-Functional Requirements',
    content: `• Performance: p99 latency < 150ms for transfer initiation API endpoints.
• Security: TLS 1.3 in transit, AES-256-GCM encryption at rest, PCI-DSS Level 1 compliance for card tokenization.
• Scalability: Horizontal auto-scaling supporting up to 10,000 active RPS during peak salary week dates.`
  }
];

export const ARCHITECTURE_DIAGRAMS: ArchitectureDiagramSpec[] = [
  {
    id: 'diagram_system_overview',
    title: '1. High-Level System Architecture',
    category: 'System Overview',
    description: 'End-to-end containerized cloud architecture spanning Mobile App (React Native/Expo), API Gateway (Nginx/Kong), NestJS Microservices, Redis Cache, PostgreSQL Cluster, and NIBSS Gateway.',
    mermaidCode: `graph TD
    Client[React Native / Mobile App] -->|HTTPS / TLS 1.3| Gateway[API Gateway / Kong]
    Gateway -->|JWT Auth & Rate Limit| AuthSvc[Auth & Session Microservice]
    Gateway -->|Transfer REST API| TxSvc[Transfer & Settlement Engine]
    Gateway -->|Bill Pay API| BillSvc[Bills & Airtime Microservice]
    
    TxSvc -->|Lock Wallet| Redis[(Redis Cluster Cache)]
    TxSvc -->|Double-Entry Post| DB[(PostgreSQL Master DB)]
    TxSvc -->|Fraud Check| FraudEngine[AI Risk Engine]
    TxSvc -->|Bank Settlement| NIBSS[NIBSS NIP / Partner Bank API]
    
    KYCSvc[KYC & Compliance Engine] -->|BVN / NIN Check| NIMC[NIMC / NIBSS Verification API]
    FraudEngine -->|Audit Trail| AuditLog[(Audit Log Store / Elasticsearch)]`
  },
  {
    id: 'diagram_double_entry',
    title: '2. Double-Entry Accounting Ledger Flow',
    category: 'Wallet & Ledger',
    description: 'Strict financial accounting balance sheet maintenance ensuring total system credits equal total system debits at all times during bank transfers.',
    mermaidCode: `sequenceDiagram
    autonumber
    actor User as User Mobile App
    participant API as API Gateway / NestJS
    participant Fraud as Risk & Velocity Engine
    participant DB as PostgreSQL Ledger DB
    participant Bank as NIBSS NIP Gateway

    User->>API: Initiate Transfer (₦15,000 to GTBank)
    API->>Fraud: Evaluate Risk Score (Amount, IP, Device, Velocity)
    Fraud-->>API: Risk Score = 8 (PASS)
    API->>DB: BEGIN TRANSACTION (SELECT FOR UPDATE Wallet)
    API->>DB: DEBIT User Wallet (₦15,000)
    API->>DB: CREDIT PayFlowX Clearing Account (₦15,000)
    API->>DB: INSERT Ledger Entry (Debit usr_1, Credit clr_acc)
    API->>Bank: Post NIP Fund Transfer (Outward)
    Bank-->>API: NIP Response Code 00 (SUCCESS)
    API->>DB: COMMIT TRANSACTION
    API-->>User: Transfer Complete (Instant Receipt)`
  },
  {
    id: 'diagram_kyc_state',
    title: '3. KYC Tier Upgrade State Machine',
    category: 'Compliance',
    description: 'State transition model governing CBN KYC Tier escalation from unverified signup to Tier 3 full financial inclusion status.',
    mermaidCode: `stateDiagram-v2
    [*] --> Tier0_Unverified
    Tier0_Unverified --> Tier1_Basic: Submit Full Name + Phone + OTP
    Tier1_Basic --> Tier2_Intermediate: Provide BVN + DOB Match (Score >= 80)
    Tier2_Intermediate --> Tier3_Advanced: Submit NIN Slip + Liveness Selfie + Address Bill
    
    Tier1_Basic --> Frozen: Flagged Sanction / PEP Match
    Tier2_Intermediate --> Frozen: BVN Name Mismatch
    Tier3_Advanced --> Tier3_Active: Compliance Officer / Automated Approval
    Tier3_Active --> [*]`
  },
  {
    id: 'diagram_database_erd',
    title: '4. Core Relational Database ERD',
    category: 'Database',
    description: 'PostgreSQL schema entity relationship graph highlighting Users, Wallets, Double-Entry Ledger, Transactions, Beneficiaries, Virtual Accounts, and Audit Logs.',
    mermaidCode: `erDiagram
    USERS ||--o{ WALLETS : owns
    USERS ||--o{ KYC_RECORDS : holds
    USERS ||--o{ BENEFICIARIES : saves
    USERS ||--o{ VIRTUAL_CARDS : holds
    WALLETS ||--o{ TRANSACTIONS : executes
    TRANSACTIONS ||--|{ LEDGER_ENTRIES : balance_impact
    USERS ||--o{ AUDIT_LOGS : triggers

    USERS {
        uuid id PK
        string full_name
        string email
        string phone_number
        string payflow_tag
        string account_tier
        boolean bvn_verified
        string pin_hash
    }

    WALLETS {
        uuid id PK
        uuid user_id FK
        string account_number
        decimal ledger_balance
        decimal available_balance
        decimal frozen_balance
    }

    TRANSACTIONS {
        uuid id PK
        string reference
        uuid user_id FK
        string type
        decimal amount
        decimal fee
        string status
        int risk_score
    }

    LEDGER_ENTRIES {
        uuid id PK
        uuid transaction_id FK
        string account_no
        string entry_type
        decimal amount
    }`
  }
];
