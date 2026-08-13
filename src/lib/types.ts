import type { Status } from "./constants";

export type UserProfile = {
  uid: string;
  email: string;
  name: string;
  mobile: string;
  state: string;
  district: string;
  city: string;
  address: string;
  createdAt: string;
  profileComplete: boolean;
};

export type StatusEvent = {
  status: Status;
  timestamp: string;
  remark: string;
};

export type Complaint = {
  id: string;
  complaintId: string;
  userId: string;
  title: string;
  category: string;
  department: string;
  state: string;
  district: string;
  location: string;
  description: string;
  imageUrls: string[];
  status: Status;
  statusHistory: StatusEvent[];
  upvotes: number;
  upvotedBy: string[];
  createdAt: string;
  updatedAt: string;
};

export type Session =
  | { kind: "citizen"; user: UserProfile }
  | { kind: "govt" }
  | null;
