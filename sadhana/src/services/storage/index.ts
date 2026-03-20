// Unified storage API — swap this file's implementation to migrate to Supabase
// All hooks and services import from here, never from mmkv.ts directly
export { mmkvStorage as storage } from './mmkv';
