// TODO: implement common types
export interface Disbursement {
  id: string;
  amount: string;
  recipient: string;
  status: 'pending' | 'completed' | 'failed';
}
