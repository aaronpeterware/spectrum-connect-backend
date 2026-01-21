/**
 * IELTS Nurse Authentication Module
 * Supabase integration for user authentication and profile management
 *
 * Environment Variables (set these in your deployment):
 * - SUPABASE_URL: Your Supabase project URL
 * - SUPABASE_ANON_KEY: Your Supabase anonymous/public key
 */

// Configuration - Use environment variables or defaults for development
const SUPABASE_CONFIG = {
    url: window.SUPABASE_URL || 'https://zncpkkzuxshhcafzehns.supabase.co',
    anonKey: window.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpuY3Bra3p1eHNoaGNhZnplaG5zIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgwMzE0MzcsImV4cCI6MjA4MzYwNzQzN30.CvMcAbkfTwSTPxZw_7hrcn1dSQQw8bIlggIH44JKMIo'
};

/**
 * IELTSAuth Class
 * Handles all authentication operations including:
 * - Email/password login
 * - Social login (Google)
 * - Password reset
 * - Profile management
 * - Subscription status
 */
class IELTSAuth {
    constructor() {
        this.supabase = null;
        this.currentUser = null;
        this.initialized = false;
        this.initPromise = this.init();
    }

    /**
     * Initialize Supabase client
     */
    async init() {
        try {
            // Check if Supabase JS is loaded
            if (typeof window.supabase === 'undefined') {
                // Load Supabase JS from CDN
                await this.loadSupabaseScript();
            }

            // Create Supabase client
            this.supabase = window.supabase.createClient(
                SUPABASE_CONFIG.url,
                SUPABASE_CONFIG.anonKey,
                {
                    auth: {
                        autoRefreshToken: true,
                        persistSession: true,
                        detectSessionInUrl: true
                    }
                }
            );

            // Set up auth state listener
            this.supabase.auth.onAuthStateChange((event, session) => {
                this.currentUser = session?.user || null;

                // Handle auth events
                if (event === 'SIGNED_IN') {
                    console.log('User signed in:', session.user.email);
                } else if (event === 'SIGNED_OUT') {
                    console.log('User signed out');
                } else if (event === 'TOKEN_REFRESHED') {
                    console.log('Token refreshed');
                }
            });

            this.initialized = true;
            return true;
        } catch (error) {
            console.error('Failed to initialize Supabase:', error);
            return false;
        }
    }

    /**
     * Load Supabase JS library from CDN
     */
    loadSupabaseScript() {
        return new Promise((resolve, reject) => {
            if (document.querySelector('script[src*="supabase"]')) {
                resolve();
                return;
            }

            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    /**
     * Ensure auth is initialized before operations
     */
    async ensureInitialized() {
        if (!this.initialized) {
            await this.initPromise;
        }
    }

    /**
     * Login with email and password
     * @param {string} email - User's email address
     * @param {string} password - User's password
     * @returns {Object} - { success: boolean, user?: User, error?: string }
     */
    async login(email, password) {
        await this.ensureInitialized();

        try {
            const { data, error } = await this.supabase.auth.signInWithPassword({
                email: email,
                password: password
            });

            if (error) {
                return {
                    success: false,
                    error: this.getErrorMessage(error)
                };
            }

            this.currentUser = data.user;

            return {
                success: true,
                user: data.user
            };
        } catch (error) {
            console.error('Login error:', error);
            return {
                success: false,
                error: 'An unexpected error occurred. Please try again.'
            };
        }
    }

    /**
     * Sign up with email and password
     * @param {string} email - User's email address
     * @param {string} password - User's password
     * @param {Object} metadata - Additional user metadata
     * @returns {Object} - { success: boolean, user?: User, error?: string }
     */
    async signUp(email, password, metadata = {}) {
        await this.ensureInitialized();

        try {
            const { data, error } = await this.supabase.auth.signUp({
                email: email,
                password: password,
                options: {
                    data: {
                        full_name: metadata.name || '',
                        country: metadata.country || '',
                        target_score: metadata.target_score || '7.0',
                        daily_goal: 30,
                        lessons_completed: 0,
                        tests_completed: 0,
                        streak_days: 0,
                        study_hours: 0
                    },
                    emailRedirectTo: `${window.location.origin}/dashboard/`
                }
            });

            if (error) {
                return {
                    success: false,
                    error: this.getErrorMessage(error)
                };
            }

            return {
                success: true,
                user: data.user,
                message: 'Please check your email to confirm your account.'
            };
        } catch (error) {
            console.error('Sign up error:', error);
            return {
                success: false,
                error: 'An unexpected error occurred. Please try again.'
            };
        }
    }

    /**
     * Login with Google OAuth
     * @param {boolean} isNewUser - Whether this is a new signup (redirect to onboarding)
     * @returns {Object} - { success: boolean, error?: string }
     */
    async loginWithGoogle(isNewUser = true) {
        await this.ensureInitialized();

        try {
            // New users go to onboarding, existing users go to dashboard
            const redirectUrl = isNewUser
                ? `${window.location.origin}/dashboard/onboarding.html`
                : `${window.location.origin}/dashboard/`;

            const { data, error } = await this.supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: redirectUrl,
                    queryParams: {
                        access_type: 'offline',
                        prompt: 'consent'
                    }
                }
            });

            if (error) {
                return {
                    success: false,
                    error: this.getErrorMessage(error)
                };
            }

            return { success: true };
        } catch (error) {
            console.error('Google login error:', error);
            return {
                success: false,
                error: 'Failed to connect with Google. Please try again.'
            };
        }
    }

    /**
     * Logout current user
     * @returns {Object} - { success: boolean, error?: string }
     */
    async logout() {
        await this.ensureInitialized();

        try {
            const { error } = await this.supabase.auth.signOut();

            if (error) {
                return {
                    success: false,
                    error: this.getErrorMessage(error)
                };
            }

            this.currentUser = null;
            return { success: true };
        } catch (error) {
            console.error('Logout error:', error);
            return {
                success: false,
                error: 'Failed to sign out. Please try again.'
            };
        }
    }

    /**
     * Get current authenticated user
     * @returns {User|null} - Current user or null
     */
    async getCurrentUser() {
        await this.ensureInitialized();

        try {
            const { data: { user }, error } = await this.supabase.auth.getUser();

            if (error || !user) {
                return null;
            }

            this.currentUser = user;
            return user;
        } catch (error) {
            console.error('Get user error:', error);
            return null;
        }
    }

    /**
     * Get current session
     * @returns {Session|null} - Current session or null
     */
    async getSession() {
        await this.ensureInitialized();

        try {
            const { data: { session }, error } = await this.supabase.auth.getSession();

            if (error) {
                return null;
            }

            return session;
        } catch (error) {
            console.error('Get session error:', error);
            return null;
        }
    }

    /**
     * Send password reset email
     * @param {string} email - User's email address
     * @returns {Object} - { success: boolean, error?: string }
     */
    async resetPassword(email) {
        await this.ensureInitialized();

        try {
            const { error } = await this.supabase.auth.resetPasswordForEmail(email, {
                redirectTo: `${window.location.origin}/dashboard/reset-password.html`
            });

            if (error) {
                return {
                    success: false,
                    error: this.getErrorMessage(error)
                };
            }

            return {
                success: true,
                message: 'Password reset email sent. Check your inbox.'
            };
        } catch (error) {
            console.error('Password reset error:', error);
            return {
                success: false,
                error: 'Failed to send reset email. Please try again.'
            };
        }
    }

    /**
     * Update user's password
     * @param {string} newPassword - New password
     * @returns {Object} - { success: boolean, error?: string }
     */
    async updatePassword(newPassword) {
        await this.ensureInitialized();

        try {
            const { error } = await this.supabase.auth.updateUser({
                password: newPassword
            });

            if (error) {
                return {
                    success: false,
                    error: this.getErrorMessage(error)
                };
            }

            return { success: true };
        } catch (error) {
            console.error('Update password error:', error);
            return {
                success: false,
                error: 'Failed to update password. Please try again.'
            };
        }
    }

    /**
     * Update user profile metadata
     * @param {Object} updates - Profile fields to update
     * @returns {Object} - { success: boolean, user?: User, error?: string }
     */
    async updateProfile(updates) {
        await this.ensureInitialized();

        try {
            const { data, error } = await this.supabase.auth.updateUser({
                data: updates
            });

            if (error) {
                return {
                    success: false,
                    error: this.getErrorMessage(error)
                };
            }

            this.currentUser = data.user;

            return {
                success: true,
                user: data.user
            };
        } catch (error) {
            console.error('Update profile error:', error);
            return {
                success: false,
                error: 'Failed to update profile. Please try again.'
            };
        }
    }

    /**
     * Get public profile of another user
     * @param {string} userId - User ID to fetch
     * @returns {Object|null} - Public profile data or null
     */
    async getPublicProfile(userId) {
        await this.ensureInitialized();

        try {
            // In a real implementation, this would query a public profiles table
            // For now, return mock data
            const { data, error } = await this.supabase
                .from('profiles')
                .select('id, full_name, avatar_url, country, level, badges, stats')
                .eq('id', userId)
                .single();

            if (error) {
                console.error('Get public profile error:', error);
                return null;
            }

            return data;
        } catch (error) {
            console.error('Get public profile error:', error);
            return null;
        }
    }

    /**
     * Check subscription status
     * @returns {Object|null} - Subscription details or null
     */
    async getSubscriptionStatus() {
        await this.ensureInitialized();

        try {
            const user = await this.getCurrentUser();
            if (!user) {
                return null;
            }

            // In a real implementation, query your subscriptions table or Stripe
            // For now, return mock data based on user metadata
            const subscription = user.user_metadata?.subscription || {
                plan_name: 'Pro Monthly',
                status: 'active',
                amount: '$14.99/month',
                renewal_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                }),
                days_remaining: 30
            };

            return subscription;
        } catch (error) {
            console.error('Get subscription error:', error);
            return null;
        }
    }

    /**
     * Check if user is authenticated
     * @returns {boolean} - True if authenticated
     */
    async isAuthenticated() {
        const user = await this.getCurrentUser();
        return user !== null;
    }

    /**
     * Redirect to login if not authenticated
     * @param {string} redirectUrl - URL to redirect to after login
     */
    async requireAuth(redirectUrl = '/dashboard/login.html') {
        const isAuth = await this.isAuthenticated();

        if (!isAuth) {
            // Store current URL for redirect after login
            sessionStorage.setItem('redirectAfterLogin', window.location.href);
            window.location.href = redirectUrl;
        }
    }

    /**
     * Handle redirect after successful login
     */
    handlePostLoginRedirect() {
        const redirectUrl = sessionStorage.getItem('redirectAfterLogin');
        if (redirectUrl) {
            sessionStorage.removeItem('redirectAfterLogin');
            window.location.href = redirectUrl;
        }
    }

    /**
     * Convert Supabase error to user-friendly message
     * @param {Error} error - Supabase error object
     * @returns {string} - User-friendly error message
     */
    getErrorMessage(error) {
        const errorMessages = {
            'Invalid login credentials': 'Invalid email or password. Please try again.',
            'Email not confirmed': 'Please check your email and confirm your account.',
            'User already registered': 'An account with this email already exists.',
            'Password should be at least 6 characters': 'Password must be at least 6 characters.',
            'Email rate limit exceeded': 'Too many attempts. Please try again later.',
            'Invalid email': 'Please enter a valid email address.'
        };

        return errorMessages[error.message] || error.message || 'An error occurred. Please try again.';
    }

    /**
     * Track user activity for analytics
     * @param {string} action - Action type (e.g., 'lesson_completed', 'test_taken')
     * @param {Object} data - Additional data about the action
     */
    async trackActivity(action, data = {}) {
        await this.ensureInitialized();

        try {
            const user = await this.getCurrentUser();
            if (!user) return;

            // In a real implementation, insert into an activity log table
            await this.supabase.from('activity_log').insert({
                user_id: user.id,
                action: action,
                data: data,
                created_at: new Date().toISOString()
            });
        } catch (error) {
            console.error('Track activity error:', error);
        }
    }

    /**
     * Update user stats (lessons, tests, streak, etc.)
     * @param {string} statType - Type of stat to update
     * @param {number} value - Value to add (default: 1)
     */
    async updateStats(statType, value = 1) {
        const user = await this.getCurrentUser();
        if (!user) return;

        const currentValue = user.user_metadata?.[statType] || 0;
        await this.updateProfile({
            [statType]: currentValue + value
        });
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { IELTSAuth };
}

// Global instance for easy access
window.IELTSAuth = IELTSAuth;
