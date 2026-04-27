export type UserRole = 'donor' | 'admin';
export type DonorTier = 'Bronze' | 'Silver' | 'Gold';

export interface UserProfile {
  userId: string;
  email: string;
  displayName: string;
  photoURL: string;
  role: UserRole;
  tier?: DonorTier;
  totalDonated?: number;
  createdAt: string;
}

export type RequestStatus = 'pending' | 'verified' | 'funded' | 'completed';
export type HelpCategory = 'Education' | 'Food' | 'Shelter' | 'Clothing';

export interface HelpRequest {
  requestId: string;
  adminId: string;
  requesterName: string;
  type: HelpCategory;
  description: string;
  proofUrl: string;
  status: RequestStatus;
  goalAmount: number;
  currentAmount: number;
  createdAt: string;
}

export interface Donation {
  donationId: string;
  donorId: string;
  requestId: string;
  amount: number;
  status: 'success' | 'pending';
  timestamp: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
