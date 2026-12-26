import { create } from 'zustand';
import { forget } from '../utils/cache';
import { supabase } from '../utils/supabase';

const NOT_CONFIGURED = {
  success: false,
  message: 'Sign-in is not set up yet: the Supabase keys are missing.'
};

const PROFILE_FIELDS = 'name, bio, location, website, role';

const toUser = (authUser, profile, permissions) => ({
  id: authUser.id,
  email: authUser.email,
  name: profile?.name || authUser.email?.split('@')[0] || 'Customer',
  bio: profile?.bio ?? '',
  location: profile?.location ?? '',
  website: profile?.website ?? '',
  role: profile?.role ?? 'user',
  permissions: permissions ?? []
});

const MESSAGES = {
  invalid_credentials: 'That email and password do not match.',
  email_not_confirmed: 'Confirm your email address first. The link is in your inbox.'
};

const toResult = (error) =>
  error ? { success: false, message: MESSAGES[error.code] ?? error.message } : { success: true };

// Decides what to show. The database policies decide what is allowed.
export const can = (user, permission) => Boolean(user?.permissions.includes(permission));
export const isStaff = (user) => Boolean(user?.permissions.length);

// Only the newest profile load may write state, so a slow one cannot undo a sign-out.
let latestLoad = 0;

const useAuthStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,
  loading: false,
  // False until the saved session has been checked. Protected routes wait for it.
  initialized: !supabase,

  initializeAuth: () => {
    if (!supabase) return undefined;

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      // Awaiting another Supabase call inside this callback can deadlock, so defer it.
      setTimeout(() => get().loadUser(session?.user ?? null), 0);
    });

    return () => data.subscription.unsubscribe();
  },

  loadUser: async (authUser) => {
    const load = ++latestLoad;

    if (!authUser) {
      if (get().user) forget();
      set({ user: null, isAuthenticated: false, initialized: true });
      return;
    }

    const [profile, permissions] = await Promise.all([
      supabase.from('profiles').select(PROFILE_FIELDS).eq('id', authUser.id).maybeSingle(),
      supabase.rpc('my_permissions')
    ]);

    if (load !== latestLoad) return;
    // What someone may see depends on who they are.
    if (get().user?.id !== authUser.id) forget();

    const error = profile.error || permissions.error;
    if (error) {
      console.error('Could not load the account:', error.message);
      // Keep what we already know about this user rather than dropping their access.
      if (get().user?.id === authUser.id) return;
    }

    set({
      user: toUser(authUser, profile.data, permissions.data),
      isAuthenticated: true,
      initialized: true
    });
  },

  login: async (email, password) => {
    if (!supabase) return NOT_CONFIGURED;

    set({ loading: true });
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    set({ loading: false });
    return toResult(error);
  },

  register: async (name, email, password) => {
    if (!supabase) return NOT_CONFIGURED;

    set({ loading: true });
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name }, emailRedirectTo: window.location.origin }
    });
    set({ loading: false });

    // No session means the project requires the email address to be confirmed first.
    return { ...toResult(error), needsConfirmation: !error && !data.session };
  },

  // Leaves the page for Google. On return, onAuthStateChange signs the user in.
  loginWithGoogle: async () => {
    if (!supabase) return NOT_CONFIGURED;

    set({ loading: true });
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin }
    });
    if (error) set({ loading: false });
    return toResult(error);
  },

  requestPasswordReset: async (email) => {
    if (!supabase) return NOT_CONFIGURED;

    set({ loading: true });
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`
    });
    set({ loading: false });
    return toResult(error);
  },

  updatePassword: async (password) => {
    if (!supabase) return NOT_CONFIGURED;

    set({ loading: true });
    const { error } = await supabase.auth.updateUser({ password });
    set({ loading: false });
    return toResult(error);
  },

  logout: async () => {
    const { error } = (await supabase?.auth.signOut({ scope: 'local' })) ?? {};
    if (error) console.error('Logout error:', error.message);
  },

  updateProfile: async ({ name, bio, location, website }) => {
    if (!supabase) return NOT_CONFIGURED;

    const { user } = get();
    const { data: profile, error } = await supabase
      .from('profiles')
      .update({ name, bio, location, website })
      .eq('id', user.id)
      .select(PROFILE_FIELDS)
      .single();

    if (!error) {
      set({ user: toUser({ id: user.id, email: user.email }, profile, user.permissions) });
    }
    return toResult(error);
  }
}));

export default useAuthStore;
