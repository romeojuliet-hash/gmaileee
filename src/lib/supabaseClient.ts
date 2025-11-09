import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

let supabase: SupabaseClient & { isMock?: boolean };

// A simple check to see if the URL is a valid HTTP/HTTPS URL
const isValidUrl = (url: string | undefined): url is string => {
    if (!url) return false;
    try {
        const parsedUrl = new URL(url);
        return parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:';
    } catch (e) {
        return false;
    }
};

if (isValidUrl(supabaseUrl) && supabaseAnonKey && supabaseAnonKey.length > 20) { // Basic check for a real key
    supabase = createClient(supabaseUrl, supabaseAnonKey);
    supabase.isMock = false;
} else {
    console.warn(
        'Supabase credentials are not valid or are placeholders. The app will run in offline mode with mock data. Please connect a Supabase project and update your .env file to enable authentication.'
    );
    // Create a mock supabase client to avoid crashes in the app
    supabase = {
        isMock: true,
        auth: {
            getSession: () => Promise.resolve({ data: { session: null }, error: null }),
            onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
            signInWithOAuth: async () => {
                console.error('Mock signInWithOAuth called. Supabase is not configured.');
                return { data: { provider: 'google', url: '#' }, error: new Error('Supabase not configured.') };
            },
        },
    } as any;
}

export { supabase };
