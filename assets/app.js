const DB_NAME = 'study-focus-pro-db';
const STORE_NAME = 'appState';

let activeStateKey = 'guest:local';

// --- Firebase config -------------------------------------------------
const firebaseConfig = {
  apiKey: 'AIzaSyBNewv0WH02w8-Dtv52NQ10oW9baTiOo-k',
  authDomain: 'cegep-tracker.firebaseapp.com',
  projectId: 'cegep-tracker',
  storageBucket: 'cegep-tracker.firebasestorage.app',
  messagingSenderId: '599905927249',
  appId: '1:599905927249:web:4fc302ca700c5285ce3870'
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const firestore = firebase.firestore();
const googleProvider = new firebase.auth.GoogleAuthProvider();

const firebaseConfigIsPlaceholder =
  firebaseConfig.apiKey === 'YOUR_API_KEY';

let currentUser = null;
let suppressNextPush = false;
let pushTimeoutId = null;
let quoteTimerId = null;

function createDefaultProject(name, color) {
  return {
    id: crypto.randomUUID(),
    name,
    color,
    tasks: []
  };
}

function createDefaultState() {
  return {
    projects: [
      createDefaultProject('Biology', '#01696f'),
      createDefaultProject('Chemistry', '#437a22'),
      createDefaultProject('Essay Writing', '#a12c7b')
    ],

    sessions: [],

    settings: {
      focusMinutes: 25,
      breakMinutes: 5,
      theme: 'dark',
      soundEnabled: true,
      schemaVersion: 3,
      weeklyGoalMinutes: 300,
      lastBackupAt: null,
      activeTab: 'timer'
    },

    timer: {
      activeProjectId: null,
      isBreak: false,
      isRunning: false,
      remainingSeconds: 1500,
      startedAt: null,
      expectedEndAt: null
    }
  };
}

const state = createDefaultState();

let dbPromise = null;
let intervalId = null;
let audioContext = null;

const els = {
  sidebar: document.getElementById('sidebar'),
  sidebarToggle: document.getElementById('sidebarToggle'),
  themeToggle: document.getElementById('themeToggle'),
  themeIcon: document.getElementById('themeIcon'),

  projectList: document.getElementById('projectList'),
  projectForm: document.getElementById('projectForm'),
  projectName: document.getElementById('projectName'),
  projectColor: document.getElementById('projectColor'),

  exportBtn: document.getElementById('exportBtn'),
  importInput: document.getElementById('importInput'),
  resetDataBtn: document.getElementById('resetDataBtn'),

  activeProjectTitle: document.getElementById('activeProjectTitle'),
  modeChip: document.getElementById('modeChip'),
  timeDisplay: document.getElementById('timeDisplay'),
  timerMessage: document.getElementById('timerMessage'),
  timerRing: document.getElementById('timerRing'),

  startPauseBtn: document.getElementById('startPauseBtn'),
  resetBtn: document.getElementById('resetBtn'),
  skipBtn: document.getElementById('skipBtn'),
  presetList: document.getElementById('presetList'),

  focusMinutesInput: document.getElementById('focusMinutesInput'),
  breakMinutesInput: document.getElementById('breakMinutesInput'),
  customTimerForm: document.getElementById('customTimerForm'),

  todayMinutes: document.getElementById('todayMinutes'),
  todaySessions: document.getElementById('todaySessions'),
  activeProjectMinutes: document.getElementById('activeProjectMinutes'),
  breakLength: document.getElementById('breakLength'),
  breakdownList: document.getElementById('breakdownList'),

  currentStreak: document.getElementById('currentStreak'),
  bestStreak: document.getElementById('bestStreak'),
  activeDays30: document.getElementById('activeDays30'),
  heatmap: document.getElementById('heatmap'),

  goalForm: document.getElementById('goalForm'),
  goalMinutesInput: document.getElementById('goalMinutesInput'),
  goalRing: document.getElementById('goalRing'),
  goalProgressPercent: document.getElementById('goalProgressPercent'),
  goalProgressLabel: document.getElementById('goalProgressLabel'),
  goalRemaining: document.getElementById('goalRemaining'),
  goalMessage: document.getElementById('goalMessage'),

  sessionList: document.getElementById('sessionList'),
  weeklyChart: document.getElementById('weeklyChart'),
  soundToggle: document.getElementById('soundToggle'),

  taskForm: document.getElementById('taskForm'),
  taskTitleInput: document.getElementById('taskTitleInput'),
  taskDueDateInput: document.getElementById('taskDueDateInput'),
  taskPriorityInput: document.getElementById('taskPriorityInput'),
  taskList: document.getElementById('taskList'),
  taskProjectMeta: document.getElementById('taskProjectMeta'),
  deadlineList: document.getElementById('deadlineList'),

  // Authentication
  signInBtn: document.getElementById('signInBtn'),
  signOutBtn: document.getElementById('signOutBtn'),
  authScreen: document.getElementById('authScreen'),
  appShell: document.getElementById('appShell'),

  accountAvatar: document.getElementById('accountAvatar'),
  accountName: document.getElementById('accountName'),
  accountEmail: document.getElementById('accountEmail'),
  authStatus: document.getElementById('authStatus'),
  syncStatus: document.getElementById('syncStatus'),
  authQuoteText: document.getElementById('authQuoteText'),

  emailForm: document.getElementById('emailForm'),
  emailInput: document.getElementById('emailInput'),
  passwordInput: document.getElementById('passwordInput'),

  passwordToggle: document.getElementById('passwordToggle'),
  passwordToggleIcon: document.getElementById('passwordToggleIcon'),

  forgotPasswordBtn: document.getElementById('forgotPasswordBtn'),
  passwordResetPanel: document.getElementById('passwordResetPanel'),
  passwordResetForm: document.getElementById('passwordResetForm'),
  resetEmailInput: document.getElementById('resetEmailInput'),
  sendResetBtn: document.getElementById('sendResetBtn'),
  backToSignInBtn: document.getElementById('backToSignInBtn'),

  emailSignInBtn: document.getElementById('emailSignInBtn'),
  emailSignUpBtn: document.getElementById('emailSignUpBtn'),
  anonBtn: document.getElementById('anonBtn'),

  guestUpgrade: document.getElementById('guestUpgrade'),
  upgradeGoogleBtn: document.getElementById('upgradeGoogleBtn'),
  upgradeEmailForm: document.getElementById('upgradeEmailForm'),
  upgradeEmailInput: document.getElementById('upgradeEmailInput'),
  upgradePasswordInput: document.getElementById('upgradePasswordInput'),
  upgradeEmailBtn: document.getElementById('upgradeEmailBtn')
};

// Make missing auth elements obvious instead of failing silently.
if (!els.authScreen || !els.appShell) {
  const missing = [
    !els.authScreen && '#authScreen',
    !els.appShell && '#appShell'
  ].filter(Boolean).join(' and ');

  console.error(
    `Cégep Tracker: ${missing} not found in index.html.`
  );

  const banner = document.createElement('div');

  banner.style.cssText =
    'position:fixed;inset:0;z-index:9999;background:#a12c7b;color:#fff;' +
    'display:flex;align-items:center;justify-content:center;padding:2rem;' +
    'text-align:center;font-family:sans-serif;font-size:1.1rem;';

  banner.textContent =
    `Configuration error: ${missing} missing from index.html.`;

  document.body.appendChild(banner);
}

init();

async function init() {
  // Do NOT load an old account's data before Firebase tells us
  // which account is actually signed in.
  await hydrateState();

  if (typeof state.settings.soundEnabled !== 'boolean') {
    state.settings.soundEnabled = true;
  }

  if (!Number.isFinite(Number(state.settings.weeklyGoalMinutes))) {
    state.settings.weeklyGoalMinutes = 300;
  }

  if (!state.timer.activeProjectId && state.projects[0]) {
    state.timer.activeProjectId = state.projects[0].id;
  }

  if (!['dark', 'light', 'system'].includes(state.settings.theme)) {
    state.settings.theme = 'dark';
  }

  recoverRunningTimer();

  bindEvents();
  applyTheme();
  initTabs();
  renderAll();
  startClockLoop();

  if (firebaseConfigIsPlaceholder) {
    els.authStatus.textContent =
      'Firebase is not configured yet.';

    els.signInBtn.disabled = true;
    els.emailSignInBtn.disabled = true;
    els.emailSignUpBtn.disabled = true;
    els.anonBtn.disabled = true;
  }

  startAuthQuotes();

  // Firebase is the authority on who is currently signed in.
  auth.onAuthStateChanged(handleAuthChange);
}

const AUTH_QUOTES = [
  'Small sessions. Big progress.',
  'Discipline beats motivation.',
  'One focused hour changes everything.',
  'Progress is quiet until it isn’t.',
  'Consistency compounds.',
  'Show up. Especially today.',
  'Deep work, done daily.',
  'Track it, and it changes.'
];

function startAuthQuotes() {
  if (!els.authQuoteText || quoteTimerId) return;

  let index = 0;

  const type = () => {
    const text = AUTH_QUOTES[index % AUTH_QUOTES.length];
    let charIndex = 0;

    els.authQuoteText.innerHTML =
      '<span class="cursor">&nbsp;</span>';

    const typeChar = () => {
      if (!document.body.contains(els.authQuoteText)) return;

      charIndex += 1;

      els.authQuoteText.innerHTML =
        `${escapeHtml(text.slice(0, charIndex))}` +
        '<span class="cursor">&nbsp;</span>';

      if (charIndex < text.length) {
        quoteTimerId = window.setTimeout(typeChar, 32);
      } else {
        quoteTimerId = window.setTimeout(() => {
          index += 1;
          type();
        }, 6000);
      }
    };

    typeChar();
  };

  type();
}

async function handleAuthChange(user) {
  console.log(
    'Cégep Tracker auth:',
    user
      ? `${user.email || user.uid} | anonymous=${user.isAnonymous}`
      : 'signed out'
  );

  currentUser = user;

  if (els.authScreen) {
    els.authScreen.hidden = Boolean(user);
  }

  if (els.appShell) {
    els.appShell.hidden = !user;
  }

  // No signed-in user.
  // Clear the in-memory state so the next user can NEVER see
  // the previous user's dashboard.
  if (!user) {
    stopRunningTimer();

    replaceState(createDefaultState());

    activeStateKey = 'guest:local';

    renderAll();
    safeRenderAccount();

    if (els.syncStatus) {
      els.syncStatus.textContent = 'Signed out.';
    }

    return;
  }

  window.clearTimeout(quoteTimerId);
  quoteTimerId = null;

  safeRenderAccount();

  if (els.syncStatus) {
    els.syncStatus.textContent = 'Syncing…';
  }

  try {
    if (user.isAnonymous) {
      // Each Firebase anonymous user gets a unique UID.
      // Therefore each guest gets a separate local database slot.
      activeStateKey = `guest:${user.uid}`;

      const guestState = await loadState(activeStateKey);

      if (guestState) {
        replaceState(buildSanitizedState(guestState));
      } else {
        replaceState(createDefaultState());
      }

      renderAll();

      await saveState(
        getPersistableState(),
        activeStateKey
      );

      if (els.syncStatus) {
        els.syncStatus.textContent = 'Guest data saved on this device.';
      }

      return;
    }

    // Permanent account.
    activeStateKey = `user:${user.uid}`;

    const remoteSnap =
      await firestore
        .collection('userStates')
        .doc(user.uid)
        .get();

    if (remoteSnap.exists) {
      // Firestore is the source of truth for an existing account.
      replaceState(
        buildSanitizedState(remoteSnap.data())
      );

      renderAll();

      await saveState(
        getPersistableState(),
        activeStateKey
      );
    } else {
      // Brand-new account.
      //
      // IMPORTANT:
      // We do NOT load "main" or any random browser data here.
      // This prevents one user's local data from appearing
      // inside another user's account.
      replaceState(createDefaultState());

      renderAll();

      await saveState(
        getPersistableState(),
        activeStateKey
      );

      await pushRemoteState();
    }

    if (els.syncStatus) {
      els.syncStatus.textContent = 'Synced.';
    }

  } catch (error) {
    console.error(
      'Cloud/local sync failed:',
      error
    );

    if (els.syncStatus) {
      els.syncStatus.textContent =
        'Sync failed — check your connection.';
    }
  }
}

function safeRenderAccount() {
  try {
    renderAccount();
  } catch (error) {
    console.error(
      'renderAccount failed:',
      error
    );
  }
}

function renderAccount() {
  if (!currentUser) {
    return;
  }

  const isGuest = currentUser.isAnonymous;

  if (els.accountAvatar) {
    els.accountAvatar.hidden = !currentUser.photoURL;
    els.accountAvatar.src =
      currentUser.photoURL || '';
  }

  if (els.accountName) {
    els.accountName.textContent =
      isGuest
        ? 'Guest account'
        : (
          currentUser.displayName ||
          currentUser.email ||
          'Signed in'
        );
  }

  if (els.accountEmail) {
    els.accountEmail.textContent =
      isGuest
        ? ''
        : (currentUser.email || '');
  }

  if (els.guestUpgrade) {
    els.guestUpgrade.hidden = !isGuest;
  }
}

// -------------------------------------------------------------
// GOOGLE AUTH
// -------------------------------------------------------------

async function signInWithGoogle() {
  if (els.authStatus) {
    els.authStatus.textContent =
      'Opening Google…';
  }

  try {
    await auth.signInWithPopup(googleProvider);

    if (els.authStatus) {
      els.authStatus.textContent = '';
    }

  } catch (error) {
    console.error(
      'Google sign-in failed:',
      error
    );

    if (els.authStatus) {
      els.authStatus.textContent =
        friendlyAuthError(error);
    }
  }
}

// -------------------------------------------------------------
// EMAIL AUTH
// -------------------------------------------------------------

async function signUpWithEmail(email, password) {
  if (!email || !password) return;

  els.authStatus.textContent =
    'Creating account…';

  try {
    await auth.createUserWithEmailAndPassword(
      email,
      password
    );

    els.authStatus.textContent = '';

  } catch (error) {
    console.error(
      'Email sign-up failed:',
      error
    );

    els.authStatus.textContent =
      friendlyAuthError(error);
  }
}

async function signInWithEmail(email, password) {
  if (!email || !password) return;

  const cleanEmail =
    email.trim().toLowerCase();

  els.authStatus.textContent =
    'Signing in…';

  try {
    /*
     * We intentionally let Firebase perform the actual
     * authentication.
     *
     * fetchSignInMethodsForEmail() can be restricted by
     * Firebase's email-enumeration protection, so we DON'T
     * use it to decide whether the password is correct.
     */

    await auth.signInWithEmailAndPassword(
      cleanEmail,
      password
    );

    els.authStatus.textContent = '';

  } catch (error) {
    console.error(
      'Email sign-in failed:',
      error
    );

    els.authStatus.textContent =
      friendlyAuthError(error);
  }
}

// -------------------------------------------------------------
// PASSWORD RESET
// -------------------------------------------------------------

async function sendPasswordReset(email) {
  const cleanEmail =
    email.trim().toLowerCase();

  if (!cleanEmail) return;

  els.authStatus.textContent =
    'Sending reset link…';

  try {
    await auth.sendPasswordResetEmail(
      cleanEmail
    );

    els.authStatus.textContent =
      'Password reset link sent. Check your email.';

  } catch (error) {
    console.error(
      'Password reset failed:',
      error
    );

    els.authStatus.textContent =
      friendlyAuthError(error);
  }
}

function showPasswordReset() {
  if (els.emailForm) {
    els.emailForm.hidden = true;
  }

  if (els.signInBtn) {
    els.signInBtn.hidden = true;
  }

  if (els.anonBtn) {
    els.anonBtn.hidden = true;
  }

  const divider =
    document.querySelector('.auth-divider');

  if (divider) {
    divider.hidden = true;
  }

  if (els.forgotPasswordBtn) {
    els.forgotPasswordBtn.hidden = true;
  }

  if (els.passwordResetPanel) {
    els.passwordResetPanel.hidden = false;
  }

  if (els.resetEmailInput) {
    els.resetEmailInput.value =
      els.emailInput?.value.trim() || '';
  }

  if (els.authStatus) {
    els.authStatus.textContent = '';
  }

  els.resetEmailInput?.focus();
}

function showSignIn() {
  if (els.emailForm) {
    els.emailForm.hidden = false;
  }

  if (els.signInBtn) {
    els.signInBtn.hidden = false;
  }

  if (els.anonBtn) {
    els.anonBtn.hidden = false;
  }

  const divider =
    document.querySelector('.auth-divider');

  if (divider) {
    divider.hidden = false;
  }

  if (els.forgotPasswordBtn) {
    els.forgotPasswordBtn.hidden = false;
  }

  if (els.passwordResetPanel) {
    els.passwordResetPanel.hidden = true;
  }

  if (els.authStatus) {
    els.authStatus.textContent = '';
  }
}

function togglePasswordVisibility() {
  if (!els.passwordInput) return;

  const showing =
    els.passwordInput.type === 'text';

  els.passwordInput.type =
    showing ? 'password' : 'text';

  if (els.passwordToggle) {
    els.passwordToggle.setAttribute(
      'aria-label',
      showing
        ? 'Show password'
        : 'Hide password'
    );

    els.passwordToggle.title =
      showing
        ? 'Show password'
        : 'Hide password';
  }

  if (els.passwordToggleIcon) {
    els.passwordToggleIcon.innerHTML =
      showing
        ? `
          <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/>
          <circle cx="12" cy="12" r="2.5"/>
        `
        : `
          <path d="M3 3l18 18"/>
          <path d="M10.6 6.1A10.9 10.9 0 0 1 12 6c6.5 0 10 6 10 6a18.3 18.3 0 0 1-3.1 3.8M6.2 6.2C3.5 8 2 12 2 12s3.5 6 10 6c1.6 0 3-.3 4.2-.8"/>
          <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>
        `;
  }
}

// -------------------------------------------------------------
// GUEST AUTH
// -------------------------------------------------------------

async function continueAsGuest() {
  els.authStatus.textContent =
    'Continuing as guest…';

  try {
    await auth.signInAnonymously();

    els.authStatus.textContent = '';

  } catch (error) {
    console.error(
      'Anonymous sign-in failed:',
      error
    );

    els.authStatus.textContent =
      friendlyAuthError(error);
  }
}

// -------------------------------------------------------------
// ACCOUNT UPGRADE
// -------------------------------------------------------------

async function linkGoogleAccount() {
  if (
    !currentUser ||
    !currentUser.isAnonymous
  ) {
    return;
  }

  if (els.syncStatus) {
    els.syncStatus.textContent =
      'Opening Google…';
  }

  try {
    await currentUser.linkWithPopup(
      googleProvider
    );

  } catch (error) {
    console.error(
      'Linking Google account failed:',
      error
    );

    if (
      error.code ===
      'auth/credential-already-in-use' ||
      error.code ===
      'auth/provider-already-linked'
    ) {
      if (els.syncStatus) {
        els.syncStatus.textContent =
          'That Google account is already connected to another account.';
      }
    } else {
      if (els.syncStatus) {
        els.syncStatus.textContent =
          friendlyAuthError(error);
      }
    }
  }
}

async function linkEmailAccount(email, password) {
  if (
    !currentUser ||
    !currentUser.isAnonymous ||
    !email ||
    !password
  ) {
    return;
  }

  try {
    const cleanEmail =
      email.trim().toLowerCase();

    const credential =
      firebase.auth.EmailAuthProvider.credential(
        cleanEmail,
        password
      );

    await currentUser.linkWithCredential(
      credential
    );

    if (els.syncStatus) {
      els.syncStatus.textContent =
        'Email account linked successfully.';
    }

  } catch (error) {
    console.error(
      'Linking email account failed:',
      error
    );

    if (
      error.code ===
        'auth/credential-already-in-use' ||
      error.code ===
        'auth/email-already-in-use'
    ) {
      els.syncStatus.textContent =
        'An account with that email already exists — sign out and sign in with it instead.';
    } else {
      els.syncStatus.textContent =
        friendlyAuthError(error);
    }
  }
}

// -------------------------------------------------------------
// AUTH ERRORS
// -------------------------------------------------------------

function friendlyAuthError(error) {
  const map = {
    'auth/email-already-in-use':
      'An account with that email already exists — try signing in instead.',

    'auth/invalid-email':
      'That email address looks invalid.',

    'auth/weak-password':
      'Password should be at least 6 characters.',

    'auth/wrong-password':
      'Incorrect password. Try again or use “Forgot password?”.',

    'auth/user-not-found':
      'No account was found with that email.',

    'auth/invalid-credential':
      'The email or password was not accepted. Try “Forgot password?” if you are sure this is the right account.',

    'auth/too-many-requests':
      'Too many attempts. Please wait a little and try again.',

    'auth/network-request-failed':
      'Network error. Check your connection and try again.',

    'auth/popup-closed-by-user':
      'The sign-in window was closed.',

    'auth/popup-blocked':
      'Your browser blocked the sign-in window. Please allow pop-ups for Cégep Tracker.',

    'auth/account-exists-with-different-credential':
      'An account already exists with this email using another sign-in method.'
  };

  return (
    map[error.code] ||
    'Something went wrong. Please try again.'
  );
}

// -------------------------------------------------------------
// SIGN OUT
// -------------------------------------------------------------

async function signOutUser() {
  window.clearTimeout(pushTimeoutId);
  pushTimeoutId = null;

  // Clear the in-memory dashboard BEFORE Firebase changes
  // auth state. This adds another layer of protection against
  // the next account seeing the previous account's data.
  stopRunningTimer();

  replaceState(createDefaultState());

  renderAll();

  await auth.signOut();
}

// -------------------------------------------------------------
// FIRESTORE SYNC
// -------------------------------------------------------------

async function pushRemoteState() {
  if (
    !currentUser ||
    currentUser.isAnonymous
  ) {
    return;
  }

  if (suppressNextPush) {
    suppressNextPush = false;
    return;
  }

  try {
    await firestore
      .collection('userStates')
      .doc(currentUser.uid)
      .set({
        projects: state.projects,
        sessions: state.sessions,
        settings: state.settings,
        timer: state.timer,
        updatedAt: new Date().toISOString()
      });

    if (els.syncStatus) {
      els.syncStatus.textContent =
        'Synced.';
    }

  } catch (error) {
    console.error(
      'Cloud push failed:',
      error
    );

    if (els.syncStatus) {
      els.syncStatus.textContent =
        'Sync failed — check your connection.';
    }
  }
}

function schedulePush() {
  if (
    !currentUser ||
    currentUser.isAnonymous
  ) {
    return;
  }

  window.clearTimeout(pushTimeoutId);

  pushTimeoutId =
    window.setTimeout(
      pushRemoteState,
      1500
    );
}

// -------------------------------------------------------------
// TABS
// -------------------------------------------------------------

function initTabs() {
  const tabs =
    document.querySelectorAll('.tab-btn');

  const panels =
    document.querySelectorAll('.tab-panel');

  const savedTab =
    state.settings.activeTab || 'timer';

  function activateTab(name) {
    tabs.forEach((btn) => {
      const isActive =
        btn.dataset.tab === name;

      btn.classList.toggle(
        'active',
        isActive
      );

      btn.setAttribute(
        'aria-selected',
        isActive ? 'true' : 'false'
      );
    });

    panels.forEach((panel) => {
      panel.classList.toggle(
        'active',
        panel.id === `tab-${name}`
      );
    });

    state.settings.activeTab = name;

    persistState();
  }

  tabs.forEach((btn) => {
    btn.addEventListener(
      'click',
      () => activateTab(btn.dataset.tab)
    );
  });

  activateTab(savedTab);
}

// -------------------------------------------------------------
// EVENTS
// -------------------------------------------------------------

function bindEvents() {
  els.sidebarToggle?.addEventListener(
    'click',
    () => {
      els.sidebar.classList.toggle('open');
    }
  );

  els.signInBtn?.addEventListener(
    'click',
    signInWithGoogle
  );

  els.signOutBtn?.addEventListener(
    'click',
    signOutUser
  );

  els.anonBtn?.addEventListener(
    'click',
    continueAsGuest
  );

  els.emailForm?.addEventListener(
    'submit',
    (event) => {
      event.preventDefault();

      signInWithEmail(
        els.emailInput.value,
        els.passwordInput.value
      );
    }
  );

  els.emailSignUpBtn?.addEventListener(
    'click',
    () => {
      signUpWithEmail(
        els.emailInput.value,
        els.passwordInput.value
      );
    }
  );

  els.passwordToggle?.addEventListener(
    'click',
    togglePasswordVisibility
  );

  els.forgotPasswordBtn?.addEventListener(
    'click',
    showPasswordReset
  );

  els.backToSignInBtn?.addEventListener(
    'click',
    showSignIn
  );

  els.passwordResetForm?.addEventListener(
    'submit',
    (event) => {
      event.preventDefault();

      sendPasswordReset(
        els.resetEmailInput.value
      );
    }
  );

  els.upgradeGoogleBtn?.addEventListener(
    'click',
    linkGoogleAccount
  );

  els.upgradeEmailForm?.addEventListener(
    'submit',
    (event) => {
      event.preventDefault();

      linkEmailAccount(
        els.upgradeEmailInput.value,
        els.upgradePasswordInput.value
      );
    }
  );

  els.projectForm.addEventListener(
    'submit',
    async (event) => {
      event.preventDefault();

      const name =
        els.projectName.value.trim();

      if (!name) return;

      const project =
        createDefaultProject(
          name,
          els.projectColor.value
        );

      state.projects.unshift(project);

      state.timer.activeProjectId =
        project.id;

      els.projectForm.reset();

      renderAll();

      await persistState();
    }
  );

  els.taskForm?.addEventListener(
    'submit',
    async (event) => {
      event.preventDefault();

      const activeProject =
        getActiveProject();

      if (!activeProject) {
        alert(
          'Select or create a project first.'
        );
        return;
      }

      const title =
        els.taskTitleInput.value.trim();

      if (!title) return;

      activeProject.tasks.unshift({
        id: crypto.randomUUID(),
        title,
        completed: false,
        createdAt:
          new Date().toISOString(),
        dueDate:
          els.taskDueDateInput.value || null,
        priority:
          els.taskPriorityInput.value ||
          'medium'
      });

      els.taskForm.reset();

      els.taskPriorityInput.value =
        'medium';

      renderAll();

      await persistState();
    }
  );

  els.goalForm?.addEventListener(
    'submit',
    async (event) => {
      event.preventDefault();

      state.settings.weeklyGoalMinutes =
        clampNumber(
          Number(
            els.goalMinutesInput.value
          ),
          30,
          5000,
          300
        );

      renderGoal();

      await persistState();
    }
  );

  els.startPauseBtn.addEventListener(
    'click',
    async () => {
      if (
        !state.timer.isBreak &&
        !getActiveProject()
      ) {
        alert(
          'Create or select a project first.'
        );

        return;
      }

      if (state.timer.isRunning) {
        stopRunningTimer();
      } else {
        ensureAudioContext();

        state.timer.isRunning = true;

        state.timer.startedAt =
          Date.now();

        state.timer.expectedEndAt =
          Date.now() +
          state.timer.remainingSeconds *
            1000;
      }

      renderTimer();

      await persistState();
    }
  );

  els.resetBtn.addEventListener(
    'click',
    async () => {
      stopRunningTimer();

      state.timer.isBreak = false;

      state.timer.remainingSeconds =
        state.settings.focusMinutes * 60;

      state.timer.startedAt = null;
      state.timer.expectedEndAt = null;

      renderAll();

      await persistState();
    }
  );

  els.skipBtn.addEventListener(
    'click',
    async () => {
      stopRunningTimer();

      state.timer.isBreak = false;

      state.timer.remainingSeconds =
        state.settings.focusMinutes * 60;

      state.timer.startedAt = null;
      state.timer.expectedEndAt = null;

      renderAll();

      await persistState();
    }
  );

  els.presetList.addEventListener(
    'click',
    async (event) => {
      const button =
        event.target.closest(
          '.preset-card'
        );

      if (!button) return;

      const minutes =
        Number(button.dataset.minutes);

      setTimerSettings(
        minutes,
        minutes >= 45 ? 10 : 5
      );

      highlightPreset(minutes);

      await persistState();
    }
  );

  els.customTimerForm.addEventListener(
    'submit',
    async (event) => {
      event.preventDefault();

      const focus =
        clampNumber(
          Number(
            els.focusMinutesInput.value
          ),
          5,
          180,
          25
        );

      const breakMin =
        clampNumber(
          Number(
            els.breakMinutesInput.value
          ),
          1,
          60,
          5
        );

      setTimerSettings(
        focus,
        breakMin
      );

      clearPresetHighlight();

      await persistState();
    }
  );

  els.themeToggle.addEventListener(
    'click',
    async () => {
      const order = [
        'system',
        'dark',
        'light'
      ];

      const currentIndex =
        order.indexOf(
          state.settings.theme
        );

      state.settings.theme =
        order[
          (currentIndex + 1) %
            order.length
        ];

      applyTheme();

      await persistState();
    }
  );

  els.exportBtn.addEventListener(
    'click',
    () => exportBackup()
  );

  els.importInput.addEventListener(
    'change',
    async (event) => {
      const file =
        event.target.files?.[0];

      if (!file) return;

      try {
        const parsed =
          JSON.parse(
            await file.text()
          );

        replaceState(
          buildSanitizedState(parsed)
        );

        renderAll();

        await persistState();

        alert(
          'Backup imported successfully.'
        );

      } catch {
        alert(
          'That file could not be imported.'
        );

      } finally {
        els.importInput.value = '';
      }
    }
  );

  els.resetDataBtn.addEventListener(
    'click',
    async () => {
      if (
        !confirm(
          'Reset all saved projects, tasks, sessions, and timer settings?'
        )
      ) {
        return;
      }

      stopRunningTimer();

      await clearSavedState();

      replaceState(
        createDefaultState()
      );

      renderAll();

      await persistState();
    }
  );

  if (els.soundToggle) {
    els.soundToggle.addEventListener(
      'change',
      async () => {
        state.settings.soundEnabled =
          els.soundToggle.checked;

        await persistState();
      }
    );
  }
}

// -------------------------------------------------------------
// INDEXEDDB
// -------------------------------------------------------------

function openDb() {
  if (dbPromise) {
    return dbPromise;
  }

  dbPromise = new Promise((resolve, reject) => {
    const request =
      indexedDB.open(
        DB_NAME,
        1
      );

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(
          STORE_NAME
        );
      }
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onerror = () => {
      reject(request.error);
    };
  });

  return dbPromise;
}

async function loadState(key = activeStateKey) {
  try {
    const db = await openDb();

    return await new Promise(
      (resolve, reject) => {
        const transaction =
          db.transaction(
            STORE_NAME,
            'readonly'
          );

        const store =
          transaction.objectStore(
            STORE_NAME
          );

        const request =
          store.get(key);

        request.onsuccess = () => {
          resolve(
            request.result || null
          );
        };

        request.onerror = () => {
          reject(request.error);
        };
      }
    );

  } catch (error) {
    console.error(
      'Could not load state:',
      error
    );

    return null;
  }
}

async function saveState(
  value,
  key = activeStateKey
) {
  try {
    const db = await openDb();

    await new Promise(
      (resolve, reject) => {
        const transaction =
          db.transaction(
            STORE_NAME,
            'readwrite'
          );

        const store =
          transaction.objectStore(
            STORE_NAME
          );

        const request =
          store.put(
            value,
            key
          );

        request.onsuccess =
          () => resolve();

        request.onerror =
          () => reject(
            request.error
          );
      }
    );

  } catch (error) {
    console.error(
      'Could not save state:',
      error
    );
  }
}

async function clearSavedState(
  key = activeStateKey
) {
  try {
    const db = await openDb();

    await new Promise(
      (resolve, reject) => {
        const transaction =
          db.transaction(
            STORE_NAME,
            'readwrite'
          );

        const store =
          transaction.objectStore(
            STORE_NAME
          );

        const request =
          store.delete(key);

        request.onsuccess =
          () => resolve();

        request.onerror =
          () => reject(
            request.error
          );
      }
    );

  } catch (error) {
    console.error(
      'Could not clear state:',
      error
    );
  }
}

// -------------------------------------------------------------
// STATE PERSISTENCE
// -------------------------------------------------------------

function getPersistableState() {
  return {
    projects: state.projects,
    sessions: state.sessions,
    settings: state.settings,
    timer: state.timer
  };
}

async function persistState() {
  const snapshot =
    getPersistableState();

  // Save to THIS user's local IndexedDB slot.
  await saveState(
    snapshot,
    activeStateKey
  );

  // Only real Firebase accounts sync to Firestore.
  // Guests NEVER push their state to the cloud.
  if (
    currentUser &&
    !currentUser.isAnonymous
  ) {
    schedulePush();
  }
}

async function hydrateState() {
  /*
   * IMPORTANT:
   *
   * We intentionally don't load a generic "main" state.
   *
   * Firebase auth hasn't told us who the user is yet.
   * Loading account data here would create the exact
   * cross-account / guest-data bug we are fixing.
   *
   * So init starts with a clean in-memory state.
   */
  replaceState(
    createDefaultState()
  );
}

function replaceState(nextState) {
  const sanitized =
    buildSanitizedState(
      nextState
    );

  state.projects.length = 0;

  state.projects.push(
    ...sanitized.projects
  );

  state.sessions.length = 0;

  state.sessions.push(
    ...sanitized.sessions
  );

  state.settings =
    sanitized.settings;

  state.timer =
    sanitized.timer;
}

function buildSanitizedState(raw) {
  const fallback =
    createDefaultState();

  if (!raw || typeof raw !== 'object') {
    return fallback;
  }

  const projects =
    Array.isArray(raw.projects)
      ? raw.projects
      : fallback.projects;

  const sessions =
    Array.isArray(raw.sessions)
      ? raw.sessions
      : [];

  const settings =
    raw.settings &&
    typeof raw.settings === 'object'
      ? raw.settings
      : {};

  const timer =
    raw.timer &&
    typeof raw.timer === 'object'
      ? raw.timer
      : {};

  const cleanProjects =
    projects
      .filter(
        project =>
          project &&
          typeof project === 'object'
      )
      .map(project => ({
        id:
          project.id ||
          crypto.randomUUID(),

        name:
          String(
            project.name ||
            'Untitled project'
          ),

        color:
          project.color ||
          '#01696f',

        tasks:
          Array.isArray(
            project.tasks
          )
            ? project.tasks
                .filter(Boolean)
                .map(task => ({
                  id:
                    task.id ||
                    crypto.randomUUID(),

                  title:
                    String(
                      task.title ||
                      'Untitled task'
                    ),

                  completed:
                    Boolean(
                      task.completed
                    ),

                  createdAt:
                    task.createdAt ||
                    new Date().toISOString(),

                  dueDate:
                    task.dueDate ||
                    null,

                  priority:
                    task.priority ||
                    'medium'
                }))
            : []
      }));

  const cleanSessions =
    sessions
      .filter(Boolean)
      .map(session => ({
        id:
          session.id ||
          crypto.randomUUID(),

        projectId:
          session.projectId ||
          null,

        startedAt:
          session.startedAt ||
          new Date().toISOString(),

        endedAt:
          session.endedAt ||
          session.startedAt ||
          new Date().toISOString(),

        durationMinutes:
          Number(
            session.durationMinutes
          ) || 0
      }));

  let activeProjectId =
    timer.activeProjectId ||
    cleanProjects[0]?.id ||
    null;

  if (
    activeProjectId &&
    !cleanProjects.some(
      project =>
        project.id ===
        activeProjectId
    )
  ) {
    activeProjectId =
      cleanProjects[0]?.id ||
      null;
  }

  return {
    projects:
      cleanProjects.length
        ? cleanProjects
        : fallback.projects,

    sessions:
      cleanSessions,

    settings: {
      focusMinutes:
        clampNumber(
          Number(
            settings.focusMinutes
          ),
          5,
          180,
          25
        ),

      breakMinutes:
        clampNumber(
          Number(
            settings.breakMinutes
          ),
          1,
          60,
          5
        ),

      theme:
        ['dark', 'light', 'system']
          .includes(
            settings.theme
          )
          ? settings.theme
          : 'dark',

      soundEnabled:
        typeof settings.soundEnabled ===
        'boolean'
          ? settings.soundEnabled
          : true,

      schemaVersion:
        Number(
          settings.schemaVersion
        ) || 3,

      weeklyGoalMinutes:
        clampNumber(
          Number(
            settings.weeklyGoalMinutes
          ),
          30,
          5000,
          300
        ),

      lastBackupAt:
        settings.lastBackupAt ||
        null,

      activeTab:
        settings.activeTab ||
        'timer'
    },

    timer: {
      activeProjectId,

      isBreak:
        Boolean(
          timer.isBreak
        ),

      isRunning:
        Boolean(
          timer.isRunning
        ),

      remainingSeconds:
        clampNumber(
          Number(
            timer.remainingSeconds
          ),
          0,
          60 * 60 * 8,
          25 * 60
        ),

      startedAt:
        timer.startedAt ||
        null,

      expectedEndAt:
        timer.expectedEndAt ||
        null
    }
  };
}

// -------------------------------------------------------------
// PROJECTS
// -------------------------------------------------------------

function getActiveProject() {
  return (
    state.projects.find(
      project =>
        project.id ===
        state.timer.activeProjectId
    ) ||
    state.projects[0] ||
    null
  );
}

function selectProject(projectId) {
  const project =
    state.projects.find(
      item =>
        item.id === projectId
    );

  if (!project) return;

  state.timer.activeProjectId =
    project.id;

  renderAll();

  persistState();
}

async function deleteProject(projectId) {
  const project =
    state.projects.find(
      item =>
        item.id === projectId
    );

  if (!project) return;

  if (
    !confirm(
      `Delete "${project.name}" and all its tasks?`
    )
  ) {
    return;
  }

  state.projects =
    state.projects.filter(
      item =>
        item.id !== projectId
    );

  state.sessions =
    state.sessions.filter(
      session =>
        session.projectId !==
        projectId
    );

  if (
    state.timer.activeProjectId ===
    projectId
  ) {
    state.timer.activeProjectId =
      state.projects[0]?.id ||
      null;
  }

  renderAll();

  await persistState();
}

// -------------------------------------------------------------
// TASKS
// -------------------------------------------------------------

async function toggleTask(
  projectId,
  taskId
) {
  const project =
    state.projects.find(
      item =>
        item.id === projectId
    );

  if (!project) return;

  const task =
    project.tasks.find(
      item =>
        item.id === taskId
    );

  if (!task) return;

  task.completed =
    !task.completed;

  renderAll();

  await persistState();
}

async function deleteTask(
  projectId,
  taskId
) {
  const project =
    state.projects.find(
      item =>
        item.id === projectId
    );

  if (!project) return;

  project.tasks =
    project.tasks.filter(
      task =>
        task.id !== taskId
    );

  renderAll();

  await persistState();
}

// -------------------------------------------------------------
// TIMER
// -------------------------------------------------------------

function setTimerSettings(
  focusMinutes,
  breakMinutes
) {
  state.settings.focusMinutes =
    focusMinutes;

  state.settings.breakMinutes =
    breakMinutes;

  stopRunningTimer();

  state.timer.isBreak =
    false;

  state.timer.remainingSeconds =
    focusMinutes * 60;

  state.timer.startedAt =
    null;

  state.timer.expectedEndAt =
    null;

  renderTimer();
}

function recoverRunningTimer() {
  if (
    !state.timer.isRunning ||
    !state.timer.expectedEndAt
  ) {
    return;
  }

  const remaining =
    Math.ceil(
      (
        state.timer.expectedEndAt -
        Date.now()
      ) / 1000
    );

  if (remaining <= 0) {
    finishTimerPhase();
  } else {
    state.timer.remainingSeconds =
      remaining;
  }
}

function startClockLoop() {
  if (intervalId) {
    clearInterval(intervalId);
  }

  intervalId =
    window.setInterval(
      () => {
        if (
          !state.timer.isRunning
        ) {
          return;
        }

        const remaining =
          Math.ceil(
            (
              state.timer.expectedEndAt -
              Date.now()
            ) / 1000
          );

        state.timer.remainingSeconds =
          Math.max(
            0,
            remaining
          );

        renderTimer();

        if (remaining <= 0) {
          finishTimerPhase();
        }
      },
      250
    );
}

function stopRunningTimer() {
  state.timer.isRunning =
    false;

  state.timer.startedAt =
    null;

  state.timer.expectedEndAt =
    null;
}

function finishTimerPhase() {
  const wasBreak =
    state.timer.isBreak;

  state.timer.isRunning =
    false;

  state.timer.startedAt =
    null;

  state.timer.expectedEndAt =
    null;

  if (!wasBreak) {
    logFocusSession();
  }

  state.timer.isBreak =
    !wasBreak;

  state.timer.remainingSeconds =
    (
      wasBreak
        ? state.settings.focusMinutes
        : state.settings.breakMinutes
    ) * 60;

  playTimerSound();

  renderAll();

  persistState();
}

function logFocusSession() {
  const project =
    getActiveProject();

  if (!project) return;

  const durationMinutes =
    Number(
      state.settings.focusMinutes
    ) || 25;

  const endedAt =
    new Date();

  const startedAt =
    new Date(
      endedAt.getTime() -
      durationMinutes * 60 * 1000
    );

  state.sessions.push({
    id:
      crypto.randomUUID(),

    projectId:
      project.id,

    startedAt:
      startedAt.toISOString(),

    endedAt:
      endedAt.toISOString(),

    durationMinutes
  });
}

function playTimerSound() {
  if (
    !state.settings.soundEnabled
  ) {
    return;
  }

  try {
    ensureAudioContext();

    const oscillator =
      audioContext.createOscillator();

    const gain =
      audioContext.createGain();

    oscillator.frequency.value =
      880;

    gain.gain.value =
      0.08;

    oscillator.connect(gain);

    gain.connect(
      audioContext.destination
    );

    oscillator.start();

    oscillator.stop(
      audioContext.currentTime +
      0.18
    );

  } catch (error) {
    console.warn(
      'Could not play timer sound:',
      error
    );
  }
}

function ensureAudioContext() {
  if (!audioContext) {
    const AudioContext =
      window.AudioContext ||
      window.webkitAudioContext;

    if (AudioContext) {
      audioContext =
        new AudioContext();
    }
  }

  if (
    audioContext &&
    audioContext.state ===
      'suspended'
  ) {
    audioContext.resume()
      .catch(() => {});
  }
}

// -------------------------------------------------------------
// RENDERING
// -------------------------------------------------------------

function renderAll() {
  renderProjects();
  renderTimer();
  renderStats();
  renderHeatmap();
  renderGoal();
  renderSessions();
  renderWeeklyChart();
  renderTasks();
  renderDeadlines();
  renderSoundToggle();
  renderThemeToggle();
  safeRenderAccount();
}

function renderProjects() {
  if (!els.projectList) return;

  els.projectList.innerHTML =
    '';

  state.projects.forEach(
    project => {
      const button =
        document.createElement(
          'button'
        );

      button.type =
        'button';

      button.className =
        'project-item';

      if (
        project.id ===
        state.timer.activeProjectId
      ) {
        button.classList.add(
          'active'
        );
      }

      button.innerHTML = `
        <span
          class="project-dot"
          style="background:${escapeHtml(project.color)}"
        ></span>
        <span class="project-name">
          ${escapeHtml(project.name)}
        </span>
        <span class="project-count">
          ${project.tasks.length}
        </span>
      `;

      button.addEventListener(
        'click',
        () => {
          selectProject(
            project.id
          );

          els.sidebar?.classList.remove(
            'open'
          );
        }
      );

      els.projectList.appendChild(
        button
      );
    }
  );
}

function renderTimer() {
  const project =
    getActiveProject();

  const totalSeconds =
    (
      state.timer.isBreak
        ? state.settings.breakMinutes
        : state.settings.focusMinutes
    ) * 60;

  const remaining =
    Math.max(
      0,
      state.timer.remainingSeconds
    );

  const minutes =
    Math.floor(
      remaining / 60
    );

  const seconds =
    remaining % 60;

  if (els.timeDisplay) {
    els.timeDisplay.textContent =
      `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  if (els.activeProjectTitle) {
    els.activeProjectTitle.textContent =
      state.timer.isBreak
        ? 'Break'
        : (
          project?.name ||
          'Select a project'
        );
  }

  if (els.modeChip) {
    els.modeChip.textContent =
      state.timer.isBreak
        ? 'Break'
        : 'Focus';
  }

  if (els.timerMessage) {
    els.timerMessage.textContent =
      state.timer.isRunning
        ? (
          state.timer.isBreak
            ? 'Take a break.'
            : 'Stay focused.'
        )
        : 'Ready when you are.';
  }

  if (els.startPauseBtn) {
    els.startPauseBtn.textContent =
      state.timer.isRunning
        ? 'Pause'
        : 'Start';
  }

  if (els.timerRing) {
    const progress =
      totalSeconds > 0
        ? remaining / totalSeconds
        : 0;

    els.timerRing.style.setProperty(
      '--progress',
      `${progress * 360}deg`
    );
  }
}

function renderStats() {
  const today =
    startOfDay(
      new Date()
    );

  const todaySessions =
    state.sessions.filter(
      session =>
        startOfDay(
          new Date(
            session.startedAt
          )
        ).getTime() ===
        today.getTime()
    );

  const todayMinutes =
    todaySessions.reduce(
      (
        total,
        session
      ) =>
        total +
        Number(
          session.durationMinutes
        ),
      0
    );

  const activeProject =
    getActiveProject();

  const activeProjectMinutes =
    state.sessions
      .filter(
        session =>
          session.projectId ===
          activeProject?.id
      )
      .reduce(
        (
          total,
          session
        ) =>
          total +
          Number(
            session.durationMinutes
          ),
        0
      );

  if (els.todayMinutes) {
    els.todayMinutes.textContent =
      formatMinutes(
        todayMinutes
      );
  }

  if (els.todaySessions) {
    els.todaySessions.textContent =
      String(
        todaySessions.length
      );
  }

  if (els.activeProjectMinutes) {
    els.activeProjectMinutes.textContent =
      formatMinutes(
        activeProjectMinutes
      );
  }

  if (els.breakLength) {
    els.breakLength.textContent =
      `${state.settings.breakMinutes} min`;
  }

  if (els.breakdownList) {
    els.breakdownList.innerHTML =
      '';

    state.projects.forEach(
      project => {
        const minutes =
          state.sessions
            .filter(
              session =>
                session.projectId ===
                project.id
            )
            .reduce(
              (
                total,
                session
              ) =>
                total +
                Number(
                  session.durationMinutes
                ),
              0
            );

        const row =
          document.createElement(
            'div'
          );

        row.className =
          'breakdown-row';

        row.innerHTML = `
          <span>${escapeHtml(project.name)}</span>
          <strong>${formatMinutes(minutes)}</strong>
        `;

        els.breakdownList.appendChild(
          row
        );
      }
    );
  }
}

function renderHeatmap() {
  if (!els.heatmap) return;

  els.heatmap.innerHTML =
    '';

  const today =
    startOfDay(
      new Date()
    );

  const dailyMinutes =
    new Map();

  state.sessions.forEach(
    session => {
      const date =
        startOfDay(
          new Date(
            session.startedAt
          )
        );

      const key =
        date.toISOString()
          .slice(0, 10);

      dailyMinutes.set(
        key,
        (
          dailyMinutes.get(key) ||
          0
        ) +
        Number(
          session.durationMinutes
        )
      );
    }
  );

  let activeDays = 0;

  for (
    let i = 29;
    i >= 0;
    i--
  ) {
    const date =
      new Date(today);

    date.setDate(
      date.getDate() - i
    );

    const key =
      date.toISOString()
        .slice(0, 10);

    const minutes =
      dailyMinutes.get(key) ||
      0;

    if (minutes > 0) {
      activeDays++;
    }

    const cell =
      document.createElement(
        'div'
      );

    cell.className =
      'heatmap-cell';

    const level =
      minutes === 0
        ? 0
        : minutes < 25
          ? 1
          : minutes < 60
            ? 2
            : minutes < 120
              ? 3
              : 4;

    cell.dataset.level =
      String(level);

    cell.title =
      `${date.toLocaleDateString()}: ${formatMinutes(minutes)}`;

    els.heatmap.appendChild(
      cell
    );
  }

  const streak =
    calculateStreaks();

  if (els.currentStreak) {
    els.currentStreak.textContent =
      String(
        streak.current
      );
  }

  if (els.bestStreak) {
    els.bestStreak.textContent =
      String(
        streak.best
      );
  }

  if (els.activeDays30) {
    els.activeDays30.textContent =
      String(
        activeDays
      );
  }
}

function calculateStreaks() {
  const activeDates =
    new Set();

  state.sessions.forEach(
    session => {
      const key =
        startOfDay(
          new Date(
            session.startedAt
          )
        )
          .toISOString()
          .slice(0, 10);

      activeDates.add(key);
    }
  );

  let current = 0;

  const cursor =
    startOfDay(
      new Date()
    );

  while (
    activeDates.has(
      cursor.toISOString()
        .slice(0, 10)
    )
  ) {
    current++;

    cursor.setDate(
      cursor.getDate() - 1
    );
  }

  const sorted =
    [...activeDates]
      .sort();

  let best = 0;
  let run = 0;
  let previous = null;

  sorted.forEach(
    key => {
      const date =
        new Date(
          `${key}T00:00:00`
        );

      if (
        previous &&
        date.getTime() -
          previous.getTime() ===
          86400000
      ) {
        run++;
      } else {
        run = 1;
      }

      best =
        Math.max(
          best,
          run
        );

      previous =
        date;
    }
  );

  return {
    current,
    best
  };
}

function renderGoal() {
  const weekStart =
    startOfWeek(
      new Date()
    );

  const weekEnd =
    new Date(
      weekStart
    );

  weekEnd.setDate(
    weekEnd.getDate() + 7
  );

  const minutes =
    state.sessions
      .filter(
        session => {
          const date =
            new Date(
              session.startedAt
            );

          return (
            date >= weekStart &&
            date < weekEnd
          );
        }
      )
      .reduce(
        (
          total,
          session
        ) =>
          total +
          Number(
            session.durationMinutes
          ),
        0
      );

  const goal =
    Math.max(
      1,
      Number(
        state.settings.weeklyGoalMinutes
      ) || 300
    );

  const percent =
    Math.min(
      100,
      Math.round(
        (minutes / goal) *
        100
      )
    );

  const remaining =
    Math.max(
      0,
      goal - minutes
    );

  if (els.goalMinutesInput) {
    els.goalMinutesInput.value =
      String(goal);
  }

  if (els.goalProgressPercent) {
    els.goalProgressPercent.textContent =
      `${percent}%`;
  }

  if (els.goalProgressLabel) {
    els.goalProgressLabel.textContent =
      `${formatMinutes(minutes)} / ${formatMinutes(goal)}`;
  }

  if (els.goalRemaining) {
    els.goalRemaining.textContent =
      remaining > 0
        ? `${formatMinutes(remaining)} remaining`
        : 'Goal completed!';
  }

  if (els.goalMessage) {
    els.goalMessage.textContent =
      percent >= 100
        ? 'You hit your weekly goal. Nice work!'
        : 'Keep going — consistency adds up.';
  }

  if (els.goalRing) {
    els.goalRing.style.setProperty(
      '--progress',
      `${percent * 3.6}deg`
    );
  }
}

function renderSessions() {
  if (!els.sessionList) return;

  els.sessionList.innerHTML =
    '';

  const recent =
    [...state.sessions]
      .sort(
        (
          a,
          b
        ) =>
          new Date(
            b.startedAt
          ) -
          new Date(
            a.startedAt
          )
      )
      .slice(
        0,
        12
      );

  if (!recent.length) {
    els.sessionList.innerHTML =
      '<p class="subtle">No study sessions yet.</p>';

    return;
  }

  recent.forEach(
    session => {
      const project =
        state.projects.find(
          item =>
            item.id ===
            session.projectId
        );

      const row =
        document.createElement(
          'div'
        );

      row.className =
        'session-row';

      row.innerHTML = `
        <div>
          <strong>${escapeHtml(project?.name || 'Unknown project')}</strong>
          <div class="subtle">
            ${formatDateTime(session.startedAt)}
          </div>
        </div>
        <strong>
          ${formatMinutes(Number(session.durationMinutes) || 0)}
        </strong>
      `;

      els.sessionList.appendChild(
        row
      );
    }
  );
}

function renderWeeklyChart() {
  if (!els.weeklyChart) return;

  els.weeklyChart.innerHTML =
    '';

  const today =
    startOfDay(
      new Date()
    );

  const data = [];

  for (
    let i = 6;
    i >= 0;
    i--
  ) {
    const date =
      new Date(today);

    date.setDate(
      date.getDate() - i
    );

    const key =
      date.toISOString()
        .slice(0, 10);

    const minutes =
      state.sessions
        .filter(
          session =>
            startOfDay(
              new Date(
                session.startedAt
              )
            )
              .toISOString()
              .slice(0, 10) ===
            key
        )
        .reduce(
          (
            total,
            session
          ) =>
            total +
            Number(
              session.durationMinutes
            ),
          0
        );

    data.push({
      date,
      minutes
    });
  }

  const max =
    Math.max(
      60,
      ...data.map(
        item =>
          item.minutes
      )
    );

  data.forEach(
    item => {
      const wrapper =
        document.createElement(
          'div'
        );

      wrapper.className =
        'chart-bar-wrapper';

      const bar =
        document.createElement(
          'div'
        );

      bar.className =
        'chart-bar';

      bar.style.height =
        `${Math.max(
          4,
          (
            item.minutes /
            max
          ) * 100
        )}%`;

      bar.title =
        `${formatMinutes(item.minutes)}`;

      const label =
        document.createElement(
          'span'
        );

      label.textContent =
        item.date.toLocaleDateString(
          undefined,
          {
            weekday: 'short'
          }
        );

      wrapper.appendChild(
        bar
      );

      wrapper.appendChild(
        label
      );

      els.weeklyChart.appendChild(
        wrapper
      );
    }
  );
}

function renderTasks() {
  const project =
    getActiveProject();

  if (els.taskProjectMeta) {
    els.taskProjectMeta.textContent =
      project
        ? project.name
        : 'No project selected';
  }

  if (!els.taskList) return;

  els.taskList.innerHTML =
    '';

  if (!project) {
    els.taskList.innerHTML =
      '<p class="subtle">Create a project to add tasks.</p>';

    return;
  }

  if (!project.tasks.length) {
    els.taskList.innerHTML =
      '<p class="subtle">No tasks yet.</p>';

    return;
  }

  const sortedTasks =
    [...project.tasks]
      .sort(
        (a, b) => {
          if (
            a.completed !==
            b.completed
          ) {
            return a.completed
              ? 1
              : -1;
          }

          const priorityOrder = {
            high: 0,
            medium: 1,
            low: 2
          };

          return (
            (
              priorityOrder[
                a.priority
              ] ?? 1
            ) -
            (
              priorityOrder[
                b.priority
              ] ?? 1
            )
          );
        }
      );

  sortedTasks.forEach(
    task => {
      const row =
        document.createElement(
          'div'
        );

      row.className =
        'task-row';

      if (task.completed) {
        row.classList.add(
          'completed'
        );
      }

      row.innerHTML = `
        <button
          type="button"
          class="task-check"
          aria-label="${
            task.completed
              ? 'Mark task incomplete'
              : 'Mark task complete'
          }"
        >
          ${
            task.completed
              ? '✓'
              : ''
          }
        </button>

        <div class="task-content">
          <strong>
            ${escapeHtml(task.title)}
          </strong>

          <div class="subtle">
            ${task.dueDate
              ? `Due ${formatDate(task.dueDate)}`
              : 'No deadline'}
            ·
            ${escapeHtml(task.priority)}
          </div>
        </div>

        <button
          type="button"
          class="task-delete"
          aria-label="Delete task"
        >
          ×
        </button>
      `;

      row
        .querySelector(
          '.task-check'
        )
        .addEventListener(
          'click',
          () =>
            toggleTask(
              project.id,
              task.id
            )
        );

      row
        .querySelector(
          '.task-delete'
        )
        .addEventListener(
          'click',
          () =>
            deleteTask(
              project.id,
              task.id
            )
        );

      els.taskList.appendChild(
        row
      );
    }
  );
}

function renderDeadlines() {
  if (!els.deadlineList) return;

  els.deadlineList.innerHTML =
    '';

  const deadlines = [];

  state.projects.forEach(
    project => {
      project.tasks.forEach(
        task => {
          if (
            task.dueDate &&
            !task.completed
          ) {
            deadlines.push({
              project,
              task
            });
          }
        }
      );
    }
  );

  deadlines.sort(
    (a, b) =>
      new Date(
        a.task.dueDate
      ) -
      new Date(
        b.task.dueDate
      )
  );

  if (!deadlines.length) {
    els.deadlineList.innerHTML =
      '<p class="subtle">No upcoming deadlines.</p>';

    return;
  }

  deadlines
    .slice(0, 8)
    .forEach(
      item => {
        const row =
          document.createElement(
            'div'
          );

        row.className =
          'deadline-row';

        row.innerHTML = `
          <div>
            <strong>
              ${escapeHtml(item.task.title)}
            </strong>

            <div class="subtle">
              ${escapeHtml(item.project.name)}
            </div>
          </div>

          <span>
            ${formatDate(item.task.dueDate)}
          </span>
        `;

        els.deadlineList.appendChild(
          row
        );
      }
    );
}

function renderSoundToggle() {
  if (els.soundToggle) {
    els.soundToggle.checked =
      Boolean(
        state.settings.soundEnabled
      );
  }
}

function renderThemeToggle() {
  if (!els.themeIcon) return;

  const iconMap = {
    dark: '☀',
    light: '◐',
    system: '◒'
  };

  els.themeIcon.textContent =
    iconMap[
      state.settings.theme
    ] || '◒';
}

function applyTheme() {
  const theme =
    state.settings.theme;

  let resolved =
    theme;

  if (
    theme === 'system'
  ) {
    resolved =
      window.matchMedia(
        '(prefers-color-scheme: dark)'
      ).matches
        ? 'dark'
        : 'light';
  }

  document.documentElement
    .setAttribute(
      'data-theme',
      resolved
    );

  renderThemeToggle();
}

// -------------------------------------------------------------
// BACKUPS
// -------------------------------------------------------------

function exportBackup() {
  const backup = {
    version: 1,
    exportedAt:
      new Date().toISOString(),
    app:
      'Cégep Tracker',
    state:
      getPersistableState()
  };

  const blob =
    new Blob(
      [
        JSON.stringify(
          backup,
          null,
          2
        )
      ],
      {
        type:
          'application/json'
      }
    );

  const url =
    URL.createObjectURL(
      blob
    );

  const link =
    document.createElement(
      'a'
    );

  link.href =
    url;

  link.download =
    `cegep-tracker-backup-${new Date().toISOString().slice(0, 10)}.json`;

  link.click();

  URL.revokeObjectURL(
    url
  );

  state.settings.lastBackupAt =
    new Date().toISOString();

  persistState();
}

// -------------------------------------------------------------
// HELPERS
// -------------------------------------------------------------

function clampNumber(
  value,
  min,
  max,
  fallback
) {
  if (!Number.isFinite(value)) {
    return fallback;
  }

  return Math.min(
    max,
    Math.max(
      min,
      value
    )
  );
}

function formatMinutes(minutes) {
  const value =
    Math.max(
      0,
      Math.round(
        Number(minutes) || 0
      )
    );

  if (value < 60) {
    return `${value} min`;
  }

  const hours =
    Math.floor(
      value / 60
    );

  const remaining =
    value % 60;

  if (!remaining) {
    return `${hours}h`;
  }

  return `${hours}h ${remaining}m`;
}

function formatDate(value) {
  const date =
    new Date(
      `${value}T00:00:00`
    );

  if (
    Number.isNaN(
      date.getTime()
    )
  ) {
    return value;
  }

  return date.toLocaleDateString(
    undefined,
    {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }
  );
}

function formatDateTime(value) {
  const date =
    new Date(value);

  if (
    Number.isNaN(
      date.getTime()
    )
  ) {
    return '';
  }

  return date.toLocaleString(
    undefined,
    {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    }
  );
}

function startOfDay(date) {
  const result =
    new Date(date);

  result.setHours(
    0,
    0,
    0,
    0
  );

  return result;
}

function startOfWeek(date) {
  const result =
    startOfDay(date);

  const day =
    result.getDay();

  const diff =
    day === 0
      ? 6
      : day - 1;

  result.setDate(
    result.getDate() -
    diff
  );

  return result;
}

function escapeHtml(value) {
  return String(
    value ?? ''
  )
    .replaceAll(
      '&',
      '&amp;'
    )
    .replaceAll(
      '<',
      '&lt;'
    )
    .replaceAll(
      '>',
      '&gt;'
    )
    .replaceAll(
      '"',
      '&quot;'
    )
    .replaceAll(
      "'",
      '&#039;'
    );
}

// -------------------------------------------------------------
// SYSTEM THEME LISTENER
// -------------------------------------------------------------

const mediaQuery =
  window.matchMedia(
    '(prefers-color-scheme: dark)'
  );

mediaQuery.addEventListener?.(
  'change',
  () => {
    if (
      state.settings.theme ===
      'system'
    ) {
      applyTheme();
    }
  }
);
