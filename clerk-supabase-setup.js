/**
 * ApexCanvas — Live Clerk Auth + Supabase Cloud Sync Module
 * Pre-configured with your Clerk & Supabase public keys.
 */
export const CLERK_CONFIG = {
  frontendApiUrl: 'https://hip-blowfish-975.clerk.accounts.dev',
  publishableKey: 'pk_test_aGlwLWJsb3dmaXNoLTk3NS5jbGVyay5hY2NvdW50cy5kZXYk'
};

export const SUPABASE_CONFIG = {
  url: 'https://dqtadxcxvkejiflwhuxe.supabase.co',
  publishableKey: 'sb_publishable_MeZ1A1tDefU8DPdB9KQzsw_Am4rCcsG'
};

export async function createAuthedSupabase() {
  if (!window.supabase) throw new Error('Supabase JS SDK not loaded');
  return window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.publishableKey, {
    global: {
      fetch: async (url, options = {}) => {
        let clerkToken = null;
        if (window.Clerk?.session) {
          try {
            clerkToken = await window.Clerk.session.getToken({ template: 'supabase' });
          } catch (e) {
            clerkToken = await window.Clerk.session.getToken();
          }
        }
        const headers = new Headers(options?.headers);
        if (clerkToken) headers.set('Authorization', `Bearer ${clerkToken}`);
        return fetch(url, { ...options, headers });
      }
    }
  });
}
