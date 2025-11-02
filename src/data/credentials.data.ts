// src/data/credentials.data.ts
import type { TCredentials } from '../types/TTypes';

export const standardUser: TCredentials = {
  username: 'standard_user',
  password: 'secret_sauce'
};

export const visualUser: TCredentials = {
  username: 'visual_user',
  password: 'secret_sauce'
};

export const lockedUser: TCredentials = {
  username: 'locked_out_user',
  password: 'secret_sauce'
};
