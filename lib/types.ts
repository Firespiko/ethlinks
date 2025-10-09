// lib/types.ts
export type TxData = {
  contract: string;
  method: string;
  params: string[]; // ← enforce string[] at generation time
};