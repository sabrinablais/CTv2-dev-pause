const DB_NAME = 'study-focus-pro-db';
const STORE_NAME = 'appState';

// Each account gets its own local storage key.
// This prevents signed-in users and guests from sharing data.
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
const firebaseConfigIsPlaceholder = firebaseConfig.apiKey === 'YOUR_API_KEY';

let currentUser = null;
let suppressNextPush = false; // avoids re-pushing state we just pulled from the cloud
let pushTimeoutId = null;
let quoteTimerId = null;
// Bumped every time handleAuthChange runs. If the user switches accounts again
// (e.g. sign out -> guest) while an earlier call is still awaiting Firestore/
// IndexedDB, the earlier call's generation goes stale and it must NOT apply
// its (now outdated) result — otherwise the old account's data can overwrite
// the new one's, which is exactly the "guest inherits my data" bug.
let authGeneration = 0;

function createDefaultProject(name, color) {
  return { id: crypto.randomUUID(), name, color, tasks: [] };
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
  sidebar: document.getElementById('sidebar'), sidebarToggle: document.getElementById('sidebarToggle'), themeToggle: document.getElementById('themeToggle'), themeIcon: document.getElementById('themeIcon'),
  projectList: document.getElementById('projectList'), projectForm: document.getElementById('projectForm'), projectName: document.getElementById('projectName'), projectColor: document.getElementById('projectColor'),
  exportBtn: document.getElementById('exportBtn'), importInput: document.getElementById('importInput'), resetDataBtn: document.getElementById('resetDataBtn'),
  activeProjectTitle: document.getElementById('activeProjectTitle'), modeChip: document.getElementById('modeChip'), timeDisplay: document.getElementById('timeDisplay'), timerMessage: document.getElementById('timerMessage'), timerRing: document.getElementById('timerRing'),
  startPauseBtn: document.getElementById('startPauseBtn'), resetBtn: document.getElementById('resetBtn'), skipBtn: document.getElementById('skipBtn'), presetList: document.getElementById('presetList'),
  focusMinutesInput: document.getElementById('focusMinutesInput'), breakMinutesInput: document.getElementById('breakMinutesInput'), customTimerForm: document.getElementById('customTimerForm'),
  todayMinutes: document.getElementById('todayMinutes'), todaySessions: document.getElementById('todaySessions'), activeProjectMinutes: document.getElementById('activeProjectMinutes'), breakLength: document.getElementById('breakLength'), breakdownList: document.getElementById('breakdownList'),
  currentStreak: document.getElementById('currentStreak'), bestStreak: document.getElementById('bestStreak'), activeDays30: document.getElementById('activeDays30'), heatmap: document.getElementById('heatmap'),
  goalForm: document.getElementById('goalForm'), goalMinutesInput: document.getElementById('goalMinutesInput'), goalRing: document.getElementById('goalRing'), goalProgressPercent: document.getElementById('goalProgressPercent'), goalProgressLabel: document.getElementById('goalProgressLabel'), goalRemaining: document.getElementById('goalRemaining'), goalMessage: document.getElementById('goalMessage'),
  sessionList: document.getElementById('sessionList'), weeklyChart: document.getElementById('weeklyChart'), soundToggle: document.getElementById('soundToggle'),
  taskForm: document.getElementById('taskForm'), taskTitleInput: document.getElementById('taskTitleInput'), taskDueDateInput: document.getElementById('taskDueDateInput'), taskPriorityInput: document.getElementById('taskPriorityInput'), taskList: document.getElementById('taskList'), taskProjectMeta: document.getElementById('taskProjectMeta'), deadlineList: document.getElementById('deadlineList'),
  signInBtn: document.getElementById('signInBtn'), signOutBtn: document.getElementById('signOutBtn'), authScreen: document.getElementById('authScreen'), appShell: document.getElementById('appShell'), accountAvatar: document.getElementById('accountAvatar'), accountName: document.getElementById('accountName'), accountEmail: document.getElementById('accountEmail'), authStatus: document.getElementById('authStatus'), syncStatus: document.getElementById('syncStatus'), authQuoteText: document.getElementById('authQuoteText'),
  emailForm: document.getElementById('emailForm'),
  emailInput: document.getElementById('emailInput'),
  passwordInput: document.getElementById('passwordInput'),
  emailSignInBtn: document.getElementById('emailSignInBtn'),
  emailSignUpBtn: document.getElementById('emailSignUpBtn'),
  anonBtn: document.getElementById('anonBtn'),
  
  passwordToggle: document.getElementById('passwordToggle'),
  forgotPasswordBtn: document.getElementById('forgotPasswordBtn'),
  passwordResetPanel: document.getElementById('passwordResetPanel'),
  passwordResetForm: document.getElementById('passwordResetForm'),
  resetEmailInput: document.getElementById('resetEmailInput'),
  sendResetBtn: document.getElementById('sendResetBtn'),
  backToSignInBtn: document.getElementById('backToSignInBtn'),  guestUpgrade: document.getElementById('guestUpgrade'), upgradeGoogleBtn: document.getElementById('upgradeGoogleBtn'), upgradeEmailForm: document.getElementById('upgradeEmailForm'), upgradeEmailInput: document.getElementById('upgradeEmailInput'), upgradePasswordInput: document.getElementById('upgradePasswordInput'), upgradeEmailBtn: document.getElementById('upgradeEmailBtn')
  };

// If index.html is out of sync with this app.js, the auth gate can silently
// fail to switch screens with no console error. Make that impossible to miss.
if (!els.authScreen || !els.appShell) {
  const missing = [!els.authScreen && '#authScreen', !els.appShell && '#appShell'].filter(Boolean).join(' and ');
  console.error(`Cégep Tracker: ${missing} not found in index.html — the login screen can never switch to the dashboard. Make sure index.html matches the latest version of this file.`);
  const banner = document.createElement('div');
  banner.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#a12c7b;color:#fff;display:flex;align-items:center;justify-content:center;padding:2rem;text-align:center;font-family:sans-serif;font-size:1.1rem;';
  banner.textContent = `Configuration error: ${missing} missing from index.html. This index.html is out of date — replace it with the latest version.`;
  document.body.appendChild(banner);
}

init();

async function init() {
  await hydrateState();

  if (typeof state.settings.soundEnabled !== 'boolean') state.settings.soundEnabled = true;
  if (!Number.isFinite(Number(state.settings.weeklyGoalMinutes))) state.settings.weeklyGoalMinutes = 300;
  if (!state.timer.activeProjectId && state.projects[0]) state.timer.activeProjectId = state.projects[0].id;
  if (!['dark', 'light'].includes(state.settings.theme)) state.settings.theme = 'dark';

  recoverRunningTimer();
  bindEvents();
  applyTheme();
  initTabs();
  renderAll();
  startClockLoop();


  if (firebaseConfigIsPlaceholder) {
    els.authStatus.textContent = 'App not configured yet: replace the placeholder firebaseConfig values in assets/app.js with your real Firebase project keys.';
    els.signInBtn.disabled = true;
    els.emailSignInBtn.disabled = true;
    els.emailSignUpBtn.disabled = true;
    els.anonBtn.disabled = true;
  }

  startAuthQuotes();
  auth.onAuthStateChanged(handleAuthChange);
}

const AUTH_QUOTES = [
  'Small sessions. Big progress.',
  'Discipline beats motivation.',
  'One focused hour changes everything.',
  'Progress is quiet until it isn\u2019t.',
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
    els.authQuoteText.innerHTML = '<span class="cursor">&nbsp;</span>';
    const typeChar = () => {
      if (!document.body.contains(els.authQuoteText)) return;
      charIndex += 1;
      els.authQuoteText.innerHTML = `${escapeHtml(text.slice(0, charIndex))}<span class="cursor">&nbsp;</span>`;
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
  const myGeneration = ++authGeneration;

  console.log(
    'Cégep Tracker: auth state changed —',
    user
      ? `signed in as ${user.email || user.uid} (anonymous: ${user.isAnonymous})`
      : 'signed out'
  );

  currentUser = user;

  // Show the correct screen immediately.
  if (els.authScreen) {
    els.authScreen.hidden = Boolean(user);
  }

  if (els.appShell) {
    els.appShell.hidden = !user;
  }

  // -----------------------------------------------------------
  // SIGNED OUT
  // -----------------------------------------------------------

  if (!user) {
    window.clearTimeout(pushTimeoutId);
    pushTimeoutId = null;

    stopRunningTimer();

    // Never keep the previous user's data in memory.
    activeStateKey = 'guest:local';
    suppressNextPush = false;

    replaceState(
      createDefaultState()
    );

    renderAll();
    safeRenderAccount();

    if (els.syncStatus) {
      els.syncStatus.textContent = '';
    }

    return;
  }

  window.clearTimeout(quoteTimerId);
  quoteTimerId = null;

  safeRenderAccount();

  // -----------------------------------------------------------
  // GUEST ACCOUNT
  // -----------------------------------------------------------

  if (user.isAnonymous) {
    activeStateKey =
      `guest:${user.uid}`;

    const guestState =
      await loadState(
        activeStateKey
      );

    // A newer sign-in/sign-out happened while this was loading — the result
    // belongs to an account that's no longer active, so discard it.
    if (myGeneration !== authGeneration) return;

    if (guestState) {
      replaceState(
        buildSanitizedState(
          guestState
        )
      );
    } else {
      replaceState(
        createDefaultState()
      );
    }

    if (
      !state.timer.activeProjectId &&
      state.projects[0]
    ) {
      state.timer.activeProjectId =
        state.projects[0].id;
    }

    renderAll();

    await saveState(
      {
        projects: state.projects,
        sessions: state.sessions,
        settings: state.settings,
        timer: state.timer
      },
      activeStateKey
    );

    if (els.syncStatus) {
      els.syncStatus.textContent =
        'Guest mode — saved on this device.';
    }

    return;
  }

  // -----------------------------------------------------------
  // PERMANENT FIREBASE ACCOUNT
  // -----------------------------------------------------------

  activeStateKey =
    `user:${user.uid}`;

  if (els.syncStatus) {
    els.syncStatus.textContent =
      'Syncing…';
  }

  try {
    const remoteSnap =
      await firestore
        .collection('userStates')
        .doc(user.uid)
        .get();

    // A newer sign-in/sign-out happened while this was loading — the result
    // belongs to an account that's no longer active, so discard it.
    if (myGeneration !== authGeneration) return;

    if (remoteSnap.exists) {
      // Existing account:
      // Firestore is the source of truth.
      suppressNextPush = true;

      replaceState(
        buildSanitizedState(
          remoteSnap.data()
        )
      );

      renderAll();

      await saveState(
        {
          projects: state.projects,
          sessions: state.sessions,
          settings: state.settings,
          timer: state.timer
        },
        activeStateKey
      );

    } else {
      // Brand-new account:
      // IMPORTANT — do NOT inherit old browser/guest data.
      replaceState(
        createDefaultState()
      );

      if (
        !state.timer.activeProjectId &&
        state.projects[0]
      ) {
        state.timer.activeProjectId =
          state.projects[0].id;
      }

      renderAll();

      await saveState(
        {
          projects: state.projects,
          sessions: state.sessions,
          settings: state.settings,
          timer: state.timer
        },
        activeStateKey
      );

      await pushRemoteState();
    }

    if (els.syncStatus) {
      els.syncStatus.textContent =
        'Synced.';
    }

  } catch (error) {
    console.error(
      'Cloud sync failed:',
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
    console.error('renderAccount failed (a UI element is likely missing from index.html):', error);
  }
}

function renderAccount() {
  if (!currentUser) {
    if (els.authStatus) els.authStatus.textContent = firebaseConfigIsPlaceholder ? els.authStatus.textContent : '';
    return;
  }
  const isGuest = currentUser.isAnonymous;
  if (els.accountAvatar) { els.accountAvatar.hidden = !currentUser.photoURL; els.accountAvatar.src = currentUser.photoURL || ''; }
  if (els.accountName) els.accountName.textContent = isGuest ? 'Guest account' : (currentUser.displayName || currentUser.email || 'Signed in');
  if (els.accountEmail) els.accountEmail.textContent = isGuest ? '' : (currentUser.email || '');
  if (els.guestUpgrade) els.guestUpgrade.hidden = !isGuest;
}

async function signInWithGoogle() {
  if (els.authStatus) els.authStatus.textContent = 'Opening Google…';

  try {
    await auth.signInWithPopup(googleProvider);
  } catch (error) {
    console.error('Google sign-in failed:', error);

    if (els.authStatus) {
      els.authStatus.textContent = friendlyAuthError(error);
    }
  }
}

async function signUpWithEmail(email, password) {
  if (!email || !password) return;
  els.authStatus.textContent = 'Creating account…';
  try {
    await auth.createUserWithEmailAndPassword(
  email.trim().toLowerCase(),
  password
);
    els.authStatus.textContent = '';
  } catch (error) {
    console.error('Email sign-up failed:', error);
    els.authStatus.textContent = friendlyAuthError(error);
  }
}

async function signInWithEmail(
  email,
  password
) {
  if (!email || !password) {
    return;
  }

  const cleanEmail =
    email.trim().toLowerCase();

  if (els.authStatus) {
    els.authStatus.textContent =
      'Signing in…';
  }

  try {
    await auth.signInWithEmailAndPassword(
      cleanEmail,
      password
    );

    if (els.authStatus) {
      els.authStatus.textContent =
        '';
    }

  } catch (error) {
    console.error(
      'Email sign-in failed:',
      error
    );

    if (els.authStatus) {
      els.authStatus.textContent =
        friendlyAuthError(error);
    }
  }
}

async function continueAsGuest() {
  els.authStatus.textContent = 'Continuing as guest…';
  try {
    await auth.signInAnonymously();
    els.authStatus.textContent = '';
  } catch (error) {
    console.error('Anonymous sign-in failed:', error);
    els.authStatus.textContent = 'Could not start a guest session.';
  }
}

// Upgrading a guest account keeps the same uid (and therefore the same Firestore
// document / data) instead of creating a brand-new, empty account.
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

    if (els.syncStatus) {
      els.syncStatus.textContent =
        friendlyAuthError(error);
    }
  }
}
async function linkEmailAccount(email, password) {
  if (!currentUser || !currentUser.isAnonymous || !email || !password) return;
  try {
    const credential = firebase.auth.EmailAuthProvider.credential(email, password);
    await currentUser.linkWithCredential(credential);
  } catch (error) {
    console.error('Linking email account failed:', error);
    if (error.code === 'auth/credential-already-in-use' || error.code === 'auth/email-already-in-use') {
      els.syncStatus.textContent = 'An account with that email already exists — sign out and sign in with it instead.';
    } else {
      els.syncStatus.textContent = friendlyAuthError(error);
    }
  }
}

function friendlyAuthError(error) {
  const map = {
    'auth/email-already-in-use':
      'An account with that email already exists, try signing in instead.',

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

async function sendPasswordReset(email) {
  const cleanEmail =
    (email || '')
      .trim()
      .toLowerCase();

  if (!cleanEmail) {
    return;
  }

  if (els.authStatus) {
    els.authStatus.textContent =
      'Sending reset link…';
  }

  try {
    await auth.sendPasswordResetEmail(
      cleanEmail
    );

    if (els.authStatus) {
      els.authStatus.textContent =
        'Password reset link sent. Check your email.';
    }

  } catch (error) {
    console.error(
      'Password reset failed:',
      error
    );

    if (els.authStatus) {
      els.authStatus.textContent =
        friendlyAuthError(error);
    }
  }
}
  
async function signOutUser() {
  await auth.signOut();
}

async function pushRemoteState() {
  // Guests never write to Firestore.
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
        updatedAt:
          new Date().toISOString()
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

// Debounce cloud writes so rapid local changes (e.g. the timer ticking) don't
// trigger a Firestore write every second.
function schedulePush() {
  if (
    !currentUser ||
    currentUser.isAnonymous
  ) {
    return;
  }

  window.clearTimeout(
    pushTimeoutId
  );

  pushTimeoutId =
    window.setTimeout(
      pushRemoteState,
      1500
    );
}
function initTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.tab-panel');
  const savedTab = state.settings.activeTab || 'timer';

  function activateTab(name) {
    tabs.forEach((btn) => {
      const isActive = btn.dataset.tab === name;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
    panels.forEach((panel) => {
      panel.classList.toggle('active', panel.id === `tab-${name}`);
    });
    state.settings.activeTab = name;
    persistState();
  }

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => activateTab(btn.dataset.tab));
  });

  activateTab(savedTab);
}

function bindEvents() {
  els.sidebarToggle?.addEventListener('click', () => els.sidebar.classList.toggle('open'));
  els.signInBtn?.addEventListener('click', signInWithGoogle);
  els.signOutBtn?.addEventListener('click', signOutUser);
  els.anonBtn?.addEventListener('click', continueAsGuest);
  els.emailForm?.addEventListener(
  'submit',
  (event) => {
    event.preventDefault();

    signInWithEmail(
      els.emailInput.value
        .trim()
        .toLowerCase(),
      els.passwordInput.value
    );
  }
);
// -----------------------------------------------------------
// PASSWORD VISIBILITY
// -----------------------------------------------------------

els.passwordToggle?.addEventListener(
  'click',
  () => {
    const showing =
      els.passwordInput.type ===
      'text';

    els.passwordInput.type =
      showing
        ? 'password'
        : 'text';

    els.passwordToggle.setAttribute(
      'aria-label',
      showing
        ? 'Show password'
        : 'Hide password'
    );

    els.passwordToggle.setAttribute(
      'title',
      showing
        ? 'Show password'
        : 'Hide password'
    );
  }
);


// -----------------------------------------------------------
// FORGOT PASSWORD
// -----------------------------------------------------------

els.forgotPasswordBtn?.addEventListener(
  'click',
  () => {
    if (
      els.resetEmailInput &&
      els.emailInput
    ) {
      els.resetEmailInput.value =
        els.emailInput.value.trim();
    }

    if (els.passwordResetPanel) {
      els.passwordResetPanel.hidden =
        false;
    }

    if (els.emailForm) {
      els.emailForm.hidden =
        true;
    }

    if (els.authStatus) {
      els.authStatus.textContent =
        '';
    }
  }
);


// -----------------------------------------------------------
// BACK TO SIGN IN
// -----------------------------------------------------------

els.backToSignInBtn?.addEventListener(
  'click',
  () => {
    if (els.passwordResetPanel) {
      els.passwordResetPanel.hidden =
        true;
    }

    if (els.emailForm) {
      els.emailForm.hidden =
        false;
    }

    if (els.authStatus) {
      els.authStatus.textContent =
        '';
    }
  }
);


// -----------------------------------------------------------
// SEND PASSWORD RESET
// -----------------------------------------------------------

els.passwordResetForm?.addEventListener(
  'submit',
  (event) => {
    event.preventDefault();

    sendPasswordReset(
      els.resetEmailInput.value
    );
  }
);

els.emailSignUpBtn?.addEventListener(
  'click',
  () => {
    signUpWithEmail(
      els.emailInput.value
        .trim()
        .toLowerCase(),
      els.passwordInput.value
    );
  }
);
  els.upgradeGoogleBtn?.addEventListener('click', () => linkGoogleAccount());
  els.upgradeEmailForm?.addEventListener('submit', (event) => { event.preventDefault(); linkEmailAccount(els.upgradeEmailInput.value.trim(), els.upgradePasswordInput.value); });
  els.projectForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const name = els.projectName.value.trim();
    if (!name) return;
    const project = createDefaultProject(name, els.projectColor.value);
    state.projects.unshift(project);
    state.timer.activeProjectId = project.id;
    els.projectForm.reset();
    renderAll();
    await persistState();
  });
  els.taskForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const activeProject = getActiveProject();
    if (!activeProject) return alert('Select or create a project first.');
    const title = els.taskTitleInput.value.trim();
    if (!title) return;
    activeProject.tasks.unshift({ id: crypto.randomUUID(), title, completed: false, createdAt: new Date().toISOString(), dueDate: els.taskDueDateInput.value || null, priority: els.taskPriorityInput.value || 'medium' });
    els.taskForm.reset();
    els.taskPriorityInput.value = 'medium';
    renderAll();
    await persistState();
  });
  els.goalForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    state.settings.weeklyGoalMinutes = clampNumber(Number(els.goalMinutesInput.value), 30, 5000, 300);
    renderGoal();
    await persistState();
  });
  els.startPauseBtn.addEventListener('click', async () => {
    if (!state.timer.isBreak && !getActiveProject()) return alert('Create or select a project first.');
    if (state.timer.isRunning) stopRunningTimer();
    else {
      ensureAudioContext();
      state.timer.isRunning = true;
      state.timer.startedAt = Date.now();
      state.timer.expectedEndAt = Date.now() + state.timer.remainingSeconds * 1000;
    }
    renderTimer();
    await persistState();
  });
  els.resetBtn.addEventListener('click', async () => { stopRunningTimer(); state.timer.isBreak = false; state.timer.remainingSeconds = state.settings.focusMinutes * 60; state.timer.startedAt = null; state.timer.expectedEndAt = null; renderAll(); await persistState(); });
  els.skipBtn.addEventListener('click', async () => { stopRunningTimer(); state.timer.isBreak = false; state.timer.remainingSeconds = state.settings.focusMinutes * 60; state.timer.startedAt = null; state.timer.expectedEndAt = null; renderAll(); await persistState(); });
  els.presetList.addEventListener('click', async (event) => {
    const button = event.target.closest('.preset-card');
    if (!button) return;
    const minutes = Number(button.dataset.minutes);
    setTimerSettings(minutes, minutes >= 45 ? 10 : 5);
    highlightPreset(minutes);
    await persistState();
  });
  els.customTimerForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const focus = clampNumber(Number(els.focusMinutesInput.value), 5, 180, 25);
    const breakMin = clampNumber(Number(els.breakMinutesInput.value), 1, 60, 5);
    setTimerSettings(focus, breakMin);
    clearPresetHighlight();
    await persistState();
  });
  els.themeToggle.addEventListener('click', async () => {
    const order = ['system', 'dark', 'light'];
    const currentIndex = order.indexOf(state.settings.theme);
    state.settings.theme = order[(currentIndex + 1) % order.length];
    applyTheme();
    await persistState();
  });
  els.exportBtn.addEventListener('click', () => exportBackup());
  els.importInput.addEventListener('change', async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      replaceState(buildSanitizedState(parsed));
      renderAll();
      await persistState();
      alert('Backup imported successfully.');
    } catch { alert('That file could not be imported.'); }
    finally { els.importInput.value = ''; }
  });
  els.resetDataBtn.addEventListener('click', async () => {
    if (!confirm('Reset all saved projects, tasks, sessions, and timer settings?')) return;
    stopRunningTimer(); await clearSavedState(); replaceState(createDefaultState()); renderAll(); await persistState();
  });
  if (els.soundToggle) els.soundToggle.addEventListener('change', async () => { state.settings.soundEnabled = els.soundToggle.checked; await persistState(); });
}

function replaceState(nextState) {
  state.projects = nextState.projects; state.sessions = nextState.sessions; state.settings = nextState.settings; state.timer = nextState.timer;
  if (!state.timer.activeProjectId && state.projects[0]) state.timer.activeProjectId = state.projects[0].id;
}

function buildSanitizedState(parsed) {
  const fallback = createDefaultState();
  const rawProjects = Array.isArray(parsed.projects) ? parsed.projects : fallback.projects;
  const next = {
    projects: rawProjects.map((project, index) => ({ id: typeof project.id === 'string' ? project.id : crypto.randomUUID(), name: typeof project.name === 'string' && project.name.trim() ? project.name.trim() : `Project ${index + 1}`, color: typeof project.color === 'string' ? project.color : fallback.projects[index % fallback.projects.length].color, tasks: Array.isArray(project.tasks) ? project.tasks.map(sanitizeTask).filter(Boolean) : [] })),
    sessions: Array.isArray(parsed.sessions) ? parsed.sessions.map(sanitizeSession).filter(Boolean) : [],
    settings: { ...fallback.settings, ...(parsed.settings || {}) },
    timer: { ...fallback.timer, ...(parsed.timer || {}) }
  };
  next.timer.isRunning = false; next.timer.startedAt = null; next.timer.expectedEndAt = null;
  if (!next.projects.find((project) => project.id === next.timer.activeProjectId)) next.timer.activeProjectId = next.projects[0]?.id ?? null;
  next.timer.remainingSeconds = Number.isFinite(next.timer.remainingSeconds) && next.timer.remainingSeconds > 0 ? next.timer.remainingSeconds : next.settings.focusMinutes * 60;
  if (typeof next.settings.soundEnabled !== 'boolean') next.settings.soundEnabled = true;
  if (!Number.isFinite(Number(next.settings.weeklyGoalMinutes))) next.settings.weeklyGoalMinutes = 300;
  next.settings.schemaVersion = 3;
  return next;
}

function sanitizeTask(task) {
  if (!task || typeof task !== 'object') return null;
  const title = typeof task.title === 'string' ? task.title.trim() : '';
  if (!title) return null;
  return { id: typeof task.id === 'string' ? task.id : crypto.randomUUID(), title, completed: Boolean(task.completed), createdAt: typeof task.createdAt === 'string' ? task.createdAt : new Date().toISOString(), dueDate: typeof task.dueDate === 'string' && task.dueDate ? task.dueDate : null, priority: ['low', 'medium', 'high'].includes(task.priority) ? task.priority : 'medium' };
}

function sanitizeSession(session) {
  if (!session || typeof session !== 'object' || !Number.isFinite(Number(session.minutes))) return null;
  return { id: typeof session.id === 'string' ? session.id : crypto.randomUUID(), projectId: typeof session.projectId === 'string' ? session.projectId : null, projectName: typeof session.projectName === 'string' ? session.projectName : 'Unknown project', color: typeof session.color === 'string' ? session.color : '#01696f', minutes: Number(session.minutes), completedAt: typeof session.completedAt === 'string' ? session.completedAt : new Date().toISOString() };
}

function setTimerSettings(focusMinutes, breakMinutes) {
  stopRunningTimer();
  state.settings.focusMinutes = focusMinutes; state.settings.breakMinutes = breakMinutes; state.timer.isBreak = false; state.timer.remainingSeconds = focusMinutes * 60; state.timer.startedAt = null; state.timer.expectedEndAt = null;
  els.focusMinutesInput.value = focusMinutes; els.breakMinutesInput.value = breakMinutes; renderAll();
}

function renderAll() {
  renderProjects(); renderTimer(); renderStats(); renderHeatmapAndStreaks(); renderGoal(); renderTasks(); renderDeadlines(); renderSessions(); renderWeeklyChart();
  if (els.soundToggle) els.soundToggle.checked = state.settings.soundEnabled !== false;
  if (els.goalMinutesInput) els.goalMinutesInput.value = state.settings.weeklyGoalMinutes;
}

function renderProjects() {
  if (!state.projects.length) return els.projectList.innerHTML = '<div class="empty-state">No projects yet. Add a subject to begin.</div>';
  els.projectList.innerHTML = state.projects.map((project) => {
    const total = getProjectTotalMinutes(project.id);
    const taskCount = project.tasks.length;
    const openTasks = project.tasks.filter((task) => !task.completed).length;
    return `<div class="project-item ${project.id === state.timer.activeProjectId ? 'active' : ''}"><button class="project-select" data-project-select="${project.id}" type="button" style="all:unset; cursor:pointer; flex:1; min-width:0;"><span class="project-meta"><span class="project-dot" style="background:${project.color};"></span><span class="project-text"><span class="project-name">${escapeHtml(project.name)}</span><span class="project-minutes">${total} minutes logged · ${openTasks}/${taskCount} open tasks</span></span></span></button><span class="project-actions"><button class="mini-btn" data-project-edit="${project.id}" type="button">Edit</button><button class="mini-btn" data-project-delete="${project.id}" type="button">Delete</button></span></div>`;
  }).join('');
  els.projectList.querySelectorAll('[data-project-select]').forEach((button) => button.addEventListener('click', async () => { state.timer.activeProjectId = button.dataset.projectSelect; renderAll(); await persistState(); }));
  els.projectList.querySelectorAll('[data-project-edit]').forEach((button) => button.addEventListener('click', async () => { const project = state.projects.find((item) => item.id === button.dataset.projectEdit); if (!project) return; const nextName = prompt('Rename project', project.name)?.trim(); if (!nextName) return; project.name = nextName; renderAll(); await persistState(); }));
  els.projectList.querySelectorAll('[data-project-delete]').forEach((button) => button.addEventListener('click', async () => { const projectId = button.dataset.projectDelete; const project = state.projects.find((item) => item.id === projectId); if (!project) return; if (!confirm(`Delete ${project.name}, all its tasks, and all its sessions?`)) return; state.projects = state.projects.filter((item) => item.id !== projectId); state.sessions = state.sessions.filter((session) => session.projectId !== projectId); if (state.timer.activeProjectId === projectId) state.timer.activeProjectId = state.projects[0]?.id ?? null; renderAll(); await persistState(); }));
}

function renderTimer() {
  const activeProject = getActiveProject();
  const totalSeconds = (state.timer.isBreak ? state.settings.breakMinutes : state.settings.focusMinutes) * 60;
  const progress = totalSeconds ? Math.max(0, (state.timer.remainingSeconds / totalSeconds) * 100) : 100;
  els.activeProjectTitle.textContent = activeProject ? activeProject.name : 'No project selected';
  els.modeChip.textContent = state.timer.isBreak ? 'Break mode' : 'Focus mode';
  els.timeDisplay.textContent = formatTime(state.timer.remainingSeconds);
  els.timerRing.style.setProperty('--progress', progress.toFixed(2));
  els.breakLength.textContent = `${state.settings.breakMinutes}m`;
  els.focusMinutesInput.value = state.settings.focusMinutes;
  els.breakMinutesInput.value = state.settings.breakMinutes;
  els.startPauseBtn.textContent = state.timer.isRunning ? 'Pause' : 'Start';
  els.skipBtn.style.display = state.timer.isBreak ? 'inline-flex' : 'none';
  els.timerMessage.textContent = state.timer.isBreak ? (state.timer.isRunning ? 'Short recovery before the next focus block.' : 'Break is ready whenever you are.') : (state.timer.isRunning ? 'Stay with this task until the timer ends.' : 'Choose a project and start your next session.');
}

function renderStats() {
  const todaySessions = state.sessions.filter((session) => isToday(session.completedAt));
  const totalMinutes = todaySessions.reduce((sum, session) => sum + session.minutes, 0);
  const activeProject = getActiveProject();
  const activeMinutes = activeProject ? todaySessions.filter((session) => session.projectId === activeProject.id).reduce((sum, session) => sum + session.minutes, 0) : 0;
  els.todayMinutes.textContent = totalMinutes;
  els.todaySessions.textContent = todaySessions.length;
  els.activeProjectMinutes.textContent = `${activeMinutes}m`;
  els.breakLength.textContent = `${state.settings.breakMinutes}m`;
  const totals = state.projects.map((project) => ({ ...project, minutes: todaySessions.filter((session) => session.projectId === project.id).reduce((sum, session) => sum + session.minutes, 0) })).sort((a, b) => b.minutes - a.minutes);
  if (!totals.length) return els.breakdownList.innerHTML = '<div class="empty-state">Project totals will appear after your first saved session.</div>';
  const max = Math.max(...totals.map((project) => project.minutes), 1);
  els.breakdownList.innerHTML = totals.map((project) => `<div class="breakdown-row"><div class="breakdown-header" style="display:flex; justify-content:space-between; gap:1rem; align-items:center;"><span style="display:flex; align-items:center; gap:0.6rem; min-width:0;"><span class="project-dot" style="background:${project.color};"></span><span class="breakdown-name">${escapeHtml(project.name)}</span></span><span class="breakdown-minutes">${project.minutes} min</span></div><div class="breakdown-bar"><div class="breakdown-fill" style="width:${(project.minutes / max) * 100}%; background:${project.color};"></div></div></div>`).join('');
}

function renderHeatmapAndStreaks() {
  const daily = getDailyTotals(30);
  const values = daily.map((day) => day.total);
  const max = Math.max(...values, 1);
  const activeDays = daily.filter((day) => day.total > 0).length;
  const { current, best } = getStreaks();
  els.currentStreak.textContent = `${current} day${current === 1 ? '' : 's'}`;
  els.bestStreak.textContent = `${best} day${best === 1 ? '' : 's'}`;
  els.activeDays30.textContent = `${activeDays} active`;
  els.heatmap.innerHTML = daily.map(({ date, total }) => {
    const level = total === 0 ? 0 : total < max * 0.25 ? 1 : total < max * 0.5 ? 2 : total < max * 0.75 ? 3 : 4;
    return `<div class="heatmap-cell heatmap-level-${level}" title="${formatDateISO(date)} · ${total} minutes"><span>${date.getDate()}</span></div>`;
  }).join('');
}

function renderGoal() {
  const goal = clampNumber(Number(state.settings.weeklyGoalMinutes), 30, 5000, 300);
  const progressMinutes = getThisWeekMinutes();
  const percent = Math.min(100, Math.round((progressMinutes / goal) * 100));
  const remaining = Math.max(0, goal - progressMinutes);
  els.goalRing.style.setProperty('--goal-progress', percent);
  els.goalProgressPercent.textContent = `${percent}%`;
  els.goalProgressLabel.textContent = `${progressMinutes} / ${goal} min`;
  els.goalRemaining.textContent = remaining > 0 ? `${remaining} min left` : 'Goal complete';
  els.goalMessage.textContent = remaining > 0 ? `Keep going to reach your weekly target.` : 'Nice work — you reached this week’s goal.';
}

function renderTasks() {
  const activeProject = getActiveProject();
  if (!activeProject) { els.taskProjectMeta.innerHTML = '<div class="empty-state">Select a project to manage tasks.</div>'; els.taskList.innerHTML = ''; return; }
  const openTasks = activeProject.tasks.filter((task) => !task.completed).length;
  els.taskProjectMeta.innerHTML = `<div style="display:flex; align-items:center; gap:0.75rem; flex-wrap:wrap;"><span class="project-dot" style="background:${activeProject.color};"></span><strong>${escapeHtml(activeProject.name)}</strong><span class="task-project-chip">${openTasks} open · ${activeProject.tasks.length} total tasks</span></div>`;
  if (!activeProject.tasks.length) return els.taskList.innerHTML = '<div class="empty-state">No tasks yet for this project. Add one above to start planning your work.</div>';
  const tasks = activeProject.tasks.slice().sort((a, b) => Number(a.completed) - Number(b.completed) || compareDueDates(a.dueDate, b.dueDate));
  els.taskList.innerHTML = tasks.map((task) => `<article class="task-card ${task.completed ? 'completed' : ''}"><button class="task-check ${task.completed ? 'is-complete' : ''}" data-task-toggle="${task.id}" type="button" aria-label="Mark task ${task.completed ? 'incomplete' : 'complete'}"></button><div class="task-main"><div class="task-topline"><span class="task-title">${escapeHtml(task.title)}</span><span class="priority-chip ${task.priority}">${capitalize(task.priority)}</span></div><div class="task-meta">${formatTaskMeta(task)}</div></div><div class="task-actions"><button class="mini-btn" data-task-edit="${task.id}" type="button">Edit</button><button class="mini-btn warn" data-task-delete="${task.id}" type="button">Delete</button></div></article>`).join('');
  els.taskList.querySelectorAll('[data-task-toggle]').forEach((button) => button.addEventListener('click', async () => { const task = activeProject.tasks.find((item) => item.id === button.dataset.taskToggle); if (!task) return; task.completed = !task.completed; renderAll(); await persistState(); }));
  els.taskList.querySelectorAll('[data-task-delete]').forEach((button) => button.addEventListener('click', async () => { activeProject.tasks = activeProject.tasks.filter((task) => task.id !== button.dataset.taskDelete); renderAll(); await persistState(); }));
  els.taskList.querySelectorAll('[data-task-edit]').forEach((button) => button.addEventListener('click', async () => { const task = activeProject.tasks.find((item) => item.id === button.dataset.taskEdit); if (!task) return; const nextTitle = prompt('Edit task name', task.title)?.trim(); if (!nextTitle) return; task.title = nextTitle; const nextDueDate = prompt('Edit deadline (YYYY-MM-DD) or leave blank to remove', task.dueDate || '')?.trim(); task.dueDate = nextDueDate || null; const nextPriority = prompt('Priority: low, medium, or high', task.priority)?.trim().toLowerCase(); if (['low', 'medium', 'high'].includes(nextPriority)) task.priority = nextPriority; renderAll(); await persistState(); }));
}

function renderDeadlines() {
  const upcoming = getAllUpcomingTasks();
  if (!upcoming.length) return els.deadlineList.innerHTML = '<div class="empty-state">No upcoming deadlines yet. Add due dates to tasks so this section can guide your study schedule.</div>';
  els.deadlineList.innerHTML = upcoming.slice(0, 8).map(({ project, task }) => { const deadline = getDeadlineDescriptor(task.dueDate); return `<article class="deadline-card"><span class="deadline-dot" style="background:${project.color};"></span><div class="deadline-main"><div class="deadline-topline"><span class="deadline-project">${escapeHtml(task.title)}</span><span class="priority-chip ${task.priority}">${capitalize(task.priority)}</span></div><div class="deadline-meta">${escapeHtml(project.name)} · Due ${formatDate(task.dueDate)}</div></div><div class="deadline-days ${deadline.className}">${deadline.label}</div></article>`; }).join('');
}

function renderSessions() {
  if (!state.sessions.length) return els.sessionList.innerHTML = '<div class="empty-state">Complete a focus session to build your study log.</div>';
  els.sessionList.innerHTML = state.sessions.slice().sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt)).slice(0, 18).map((session) => `<article class="session-item"><span class="session-dot" style="background:${session.color};"></span><div><div class="session-title">${escapeHtml(session.projectName)}</div><div class="session-date">${formatDateTime(session.completedAt)}</div></div><div style="text-align:right;"><div class="session-title">${session.minutes}m</div><div class="session-time">focus</div></div></article>`).join('');
}

function renderWeeklyChart() {
  const days = Array.from({ length: 7 }, (_, offset) => { const date = new Date(); date.setHours(0,0,0,0); date.setDate(date.getDate() - (6 - offset)); return date; });
  const totals = days.map((date) => ({ date, total: state.sessions.filter((session) => sameDay(new Date(session.completedAt), date)).reduce((sum, session) => sum + session.minutes, 0) }));
  const max = Math.max(...totals.map((item) => item.total), 1);
  els.weeklyChart.innerHTML = totals.map(({ date, total }) => `<div class="day-column"><div class="day-minutes">${total}m</div><div class="day-bar-wrap"><div class="day-bar" style="height:${Math.max(8, (total / max) * 180)}px;"></div></div><div class="day-label">${date.toLocaleDateString([], { weekday: 'short' })}</div></div>`).join('');
}

function startClockLoop() {
  window.clearInterval(intervalId);
  intervalId = window.setInterval(async () => {
    if (!state.timer.isRunning || !state.timer.expectedEndAt) return;
    const remaining = Math.max(0, Math.round((state.timer.expectedEndAt - Date.now()) / 1000));
    state.timer.remainingSeconds = remaining;
    if (remaining <= 0) await completeCurrentBlock();
    renderTimer();
  }, 1000);
}

async function completeCurrentBlock() {
  stopRunningTimer(); playAlarm();
  if (!state.timer.isBreak) {
    const activeProject = getActiveProject();
    if (activeProject) state.sessions.push({ id: crypto.randomUUID(), projectId: activeProject.id, projectName: activeProject.name, color: activeProject.color, minutes: state.settings.focusMinutes, completedAt: new Date().toISOString() });
    state.timer.isBreak = true; state.timer.remainingSeconds = state.settings.breakMinutes * 60;
  } else { state.timer.isBreak = false; state.timer.remainingSeconds = state.settings.focusMinutes * 60; }
  renderAll(); await persistState();
}

function stopRunningTimer() { state.timer.isRunning = false; state.timer.startedAt = null; state.timer.expectedEndAt = null; }
function recoverRunningTimer() {
  if (!state.timer.isRunning || !state.timer.expectedEndAt) return stopRunningTimer();
  const remaining = Math.max(0, Math.round((state.timer.expectedEndAt - Date.now()) / 1000));
  if (remaining <= 0) { state.timer.isRunning = false; state.timer.remainingSeconds = state.timer.isBreak ? state.settings.breakMinutes * 60 : state.settings.focusMinutes * 60; state.timer.startedAt = null; state.timer.expectedEndAt = null; }
  else state.timer.remainingSeconds = remaining;
}
function getActiveProject() { return state.projects.find((project) => project.id === state.timer.activeProjectId) ?? null; }
function getProjectTotalMinutes(projectId) { return state.sessions.filter((session) => session.projectId === projectId).reduce((sum, session) => sum + session.minutes, 0); }
function getAllUpcomingTasks() { return state.projects.flatMap((project) => project.tasks.filter((task) => task.dueDate && !task.completed).map((task) => ({ project, task }))).sort((a, b) => compareDueDates(a.task.dueDate, b.task.dueDate)); }
function compareDueDates(a, b) { if (!a && !b) return 0; if (!a) return 1; if (!b) return -1; return new Date(`${a}T00:00:00`).getTime() - new Date(`${b}T00:00:00`).getTime(); }
function formatTaskMeta(task) { const parts = [task.completed ? 'Completed' : 'Open']; if (task.dueDate) { const descriptor = getDeadlineDescriptor(task.dueDate); parts.push(`Due ${formatDate(task.dueDate)}`); parts.push(descriptor.label); } else parts.push('No deadline'); return parts.join(' · '); }
function getDeadlineDescriptor(dateString) { const today = new Date(); today.setHours(0,0,0,0); const due = new Date(`${dateString}T00:00:00`); due.setHours(0,0,0,0); const diffDays = Math.round((due.getTime() - today.getTime()) / 86400000); if (diffDays < 0) return { label: `${Math.abs(diffDays)} day${Math.abs(diffDays) === 1 ? '' : 's'} late`, className: 'overdue' }; if (diffDays === 0) return { label: 'Today', className: 'today' }; if (diffDays === 1) return { label: '1 day left', className: 'soon' }; return { label: `${diffDays} days left`, className: diffDays <= 3 ? 'soon' : '' }; }
function getDailyTotals(daysBack) {
  return Array.from({ length: daysBack }, (_, index) => {
    const date = new Date(); date.setHours(0,0,0,0); date.setDate(date.getDate() - (daysBack - 1 - index));
    const total = state.sessions.filter((session) => sameDay(new Date(session.completedAt), date)).reduce((sum, session) => sum + session.minutes, 0);
    return { date, total };
  });
}
function getStreaks() {
  const daily = getDailyTotals(365).map((day) => day.total > 0 ? 1 : 0);
  let best = 0, current = 0, running = 0;
  for (const value of daily) { running = value ? running + 1 : 0; if (running > best) best = running; }
  for (let i = daily.length - 1; i >= 0; i--) { if (daily[i]) current++; else break; }
  return { current, best };
}
function getThisWeekMinutes() {
  const now = new Date();
  const day = now.getDay();
  const diffToMonday = (day + 6) % 7;
  const monday = new Date(now); monday.setHours(0,0,0,0); monday.setDate(now.getDate() - diffToMonday);
  return state.sessions.filter((session) => new Date(session.completedAt) >= monday).reduce((sum, session) => sum + session.minutes, 0);
}
function ensureAudioContext() { if (!audioContext) { const Ctx = window.AudioContext || window.webkitAudioContext; if (!Ctx) return; audioContext = new Ctx(); } if (audioContext && audioContext.state === 'suspended') audioContext.resume(); }
function playAlarm() { if (!state.settings.soundEnabled) return; try { ensureAudioContext(); if (!audioContext) return; const oscillator = audioContext.createOscillator(); const gain = audioContext.createGain(); oscillator.type = 'square'; oscillator.frequency.value = 880; gain.gain.value = 0.3; oscillator.connect(gain); gain.connect(audioContext.destination); const now = audioContext.currentTime; oscillator.start(now); oscillator.stop(now + 0.4); } catch (e) { console.warn('Could not play alarm sound', e); } }
function applyTheme() { let theme = state.settings.theme; if (theme === 'system') theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; document.documentElement.setAttribute('data-theme', theme); els.themeToggle.setAttribute('aria-label', `Theme: ${state.settings.theme}`); els.themeIcon.innerHTML = theme === 'dark' ? '<path d="M12 3v2M12 19v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M3 12h2M19 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke-linecap="round"/><circle cx="12" cy="12" r="4"></circle>' : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>'; }
function exportBackup() { state.settings.lastBackupAt = new Date().toISOString(); const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'study-focus-backup.json'; a.click(); URL.revokeObjectURL(url); }
async function hydrateState() {
  // Start with a clean in-memory state.
  // Firebase will load the correct account-specific state
  // once authentication has finished resolving.
  replaceState(
    createDefaultState()
  );

  return false;
}


function getPersistableState() {
  return {
    projects: state.projects,
    sessions: state.sessions,
    settings: state.settings,
    timer: state.timer
  };
}


async function persistState() {
  await saveState(
    getPersistableState(),
    activeStateKey
  );

  schedulePush();
}


function openDatabase() {
  if (dbPromise) {
    return dbPromise;
  }

  dbPromise =
    new Promise(
      (resolve, reject) => {
        const request =
          indexedDB.open(
            DB_NAME,
            1
          );

        request.onupgradeneeded =
          () => {
            const db =
              request.result;

            if (
              !db.objectStoreNames.contains(
                STORE_NAME
              )
            ) {
              db.createObjectStore(
                STORE_NAME
              );
            }
          };

        request.onsuccess =
          () =>
            resolve(
              request.result
            );

        request.onerror =
          () =>
            reject(
              request.error
            );
      }
    );

  return dbPromise;
}


async function saveState(
  data,
  key = activeStateKey
) {
  const db =
    await openDatabase();

  return new Promise(
    (resolve, reject) => {
      const tx =
        db.transaction(
          STORE_NAME,
          'readwrite'
        );

      tx.objectStore(
        STORE_NAME
      ).put(
        data,
        key
      );

      tx.oncomplete =
        () => resolve();

      tx.onerror =
        () => reject(
          tx.error
        );
    }
  );
}


async function loadState(
  key = activeStateKey
) {
  const db =
    await openDatabase();

  return new Promise(
    (resolve, reject) => {
      const tx =
        db.transaction(
          STORE_NAME,
          'readonly'
        );

      const request =
        tx.objectStore(
          STORE_NAME
        ).get(key);

      request.onsuccess =
        () =>
          resolve(
            request.result ||
            null
          );

      request.onerror =
        () =>
          reject(
            request.error
          );
    }
  );
}


async function clearSavedState(
  key = activeStateKey
) {
  const db =
    await openDatabase();

  return new Promise(
    (resolve, reject) => {
      const tx =
        db.transaction(
          STORE_NAME,
          'readwrite'
        );

      tx.objectStore(
        STORE_NAME
      ).delete(key);

      tx.oncomplete =
        () => resolve();

      tx.onerror =
        () => reject(
          tx.error
        );
    }
  );
}
function formatTime(totalSeconds) { const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0'); const seconds = String(totalSeconds % 60).padStart(2, '0'); return `${minutes}:${seconds}`; }
function formatDateTime(value) { return new Date(value).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }); }
function formatDate(value) { return new Date(`${value}T00:00:00`).toLocaleDateString([], { month: 'short', day: 'numeric' }); }
function formatDateISO(value) { return new Date(value).toISOString().slice(0, 10); }
function isToday(value) { return sameDay(new Date(value), new Date()); }
function sameDay(a, b) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
function clampNumber(value, min, max, fallback) { if (!Number.isFinite(value)) return fallback; return Math.min(max, Math.max(min, value)); }
function highlightPreset(minutes) { document.querySelectorAll('.preset-card').forEach((card) => card.classList.toggle('active', Number(card.dataset.minutes) === minutes)); }
function clearPresetHighlight() { document.querySelectorAll('.preset-card').forEach((card) => card.classList.remove('active')); }
function capitalize(value) { return value.charAt(0).toUpperCase() + value.slice(1); }
function escapeHtml(str) { return String(str).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char])); }
