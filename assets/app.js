const DB_NAME = 'study-focus-pro-db';
const STORE_NAME = 'appState';

// --- Language / translations -----------------------------------------
function getInitialLanguage() {
  try {
    const saved = localStorage.getItem('ct_lang');
    if (saved === 'fr' || saved === 'en') return saved;
  } catch (e) { /* localStorage unavailable — fall back to default */ }
  return 'fr'; // Québec: French is the default when nothing was chosen
}

const I18N = {
  en: {
    skipToContent: 'Skip to content',
    langToggleLabel: 'FR',
    langToggleAria: 'Switch to French',
    auth_welcome: 'Welcome',
    auth_title: 'Sign in to your study space',
    auth_subtitle: 'Each person gets their own private, synced dashboard.',
    auth_google: 'Continue with Google',
    auth_orEmail: 'or use email',
    auth_email: 'Email',
    auth_password: 'Password',
    auth_emailPlaceholder: 'you@example.com',
    auth_passwordPlaceholder: 'At least 6 characters',
    auth_forgotPassword: 'Forgot password?',
    auth_createAccount: 'Create account',
    auth_signIn: 'Sign in',
    auth_resetEyebrow: 'Password reset',
    auth_resetHeading: 'Reset your password',
    auth_resetBody: "Enter your email and we'll send you a link to choose a new password.",
    auth_sendResetLink: 'Send reset link',
    auth_backToSignIn: '← Back to sign in',
    auth_continueGuest: 'Continue without an account',
    auth_showPassword: 'Show password',
    auth_hidePassword: 'Hide password',
    consent_accept: 'I accept the',
    consent_terms: 'Terms of Use',
    consent_and: 'and the',
    consent_privacy: 'Privacy Policy',
    consent_analytics: 'Optional: allow usage statistics (Google Analytics).',
    consent_required: 'Please accept the Terms of Use and Privacy Policy to create an account.',
    consent_declined: 'You need to accept the Terms of Use and Privacy Policy to use Cégep Tracker.',
    gate_eyebrow: 'Before you continue',
    gate_title: 'Terms of Use and Privacy Policy',
    gate_body: 'To use Cégep Tracker, please read and accept our Terms of Use and Privacy Policy.',
    gate_minor: 'If you are under 14, a parent or guardian must accept on your behalf.',
    gate_accept: 'Accept and continue',
    gate_decline: 'Decline and sign out',
    privacy_eyebrow: 'Privacy',
    privacy_heading: 'Privacy & legal',
    privacy_analyticsLabel: 'Allow usage statistics (Google Analytics)',
    about_eyebrow: 'About',
    about_heading: 'Why it works',
    about_body: 'Where each feature comes from and what research says about it, with sources.',
    about_link: 'About & the science',
    about_infoAria: 'Learn more about this feature (opens a new tab)',
    timer_switchTo: 'Switch timer to {name}',
    timer_badge: 'Timer',
    confirm_cancel: 'Cancel',
    confirm_switchTitle: 'Change the timer subject?',
    confirm_switchMessage: 'The timer is running for {from}. The time already studied ({minutes} min) will be credited to {from}, and the rest of the session will count for {to}.',
    confirm_switchMessageNoTime: 'The timer is running for {from}. The rest of the session will count for {to}.',
    confirm_switchConfirm: 'Switch subject',
    confirm_resetTitle: 'Reset the timer?',
    confirm_resetMessage: 'The time studied in this session will not be saved.',
    confirm_resetMessagePartial: 'The time studied since the last subject change will not be saved.',
    confirm_durationTitle: 'Change the timer length?',
    confirm_durationMessage: 'The timer will be reset, and the time studied in this session will not be saved.',
    confirm_durationConfirm: 'Change length',
    confirm_deleteTitle: 'Delete this project?',
    status_openingGoogle: 'Opening Google…',
    status_creatingAccount: 'Creating account…',
    status_signingIn: 'Signing in…',
    status_continuingGuest: 'Continuing as guest…',
    status_couldNotStartGuest: 'Could not start a guest session.',
    status_sendingReset: 'Sending reset link…',
    status_resetSent: 'Password reset link sent. Check your email.',
    status_syncing: 'Syncing…',
    status_synced: 'Synced.',
    status_syncFailed: 'Sync failed, check your connection.',
    status_guestSaved: 'Guest mode, saved on this device.',
    status_emailExistsSwitch: 'An account with that email already exists. Sign out and sign in with it instead.',
    status_couldNotLink: 'Could not link that account.',
    status_configPlaceholder: 'App not configured yet: replace the placeholder firebaseConfig values in assets/app.js with your real Firebase project keys.',
    err_emailInUse: 'An account with that email already exists, try signing in instead.',
    err_invalidEmail: 'That email address looks invalid.',
    err_weakPassword: 'Password should be at least 6 characters.',
    err_wrongPassword: 'Incorrect password. Try again or use “Forgot password?”.',
    err_userNotFound: 'No account was found with that email.',
    err_invalidCredential: 'The email or password was not accepted. Try “Forgot password?” if you are sure this is the right account.',
    err_tooManyRequests: 'Too many attempts. Please wait a little and try again.',
    err_networkFailed: 'Network error. Check your connection and try again.',
    err_popupClosed: 'The sign-in window was closed.',
    err_popupBlocked: 'Your browser blocked the sign-in window. Please allow pop-ups for Cégep Tracker.',
    err_accountExistsDifferentCred: 'An account already exists with this email using another sign-in method.',
    err_generic: 'Something went wrong. Please try again.',
    account_eyebrow: 'Account',
    account_heading: 'Your profile',
    account_guestWarning: "You're using a guest account, this data only lives on this device/browser. Add a permanent sign-in to keep it safe:",
    account_linkGoogle: 'Link Google account',
    account_linkEmail: 'Link email account',
    account_signOut: 'Sign out',
    account_guestLabel: 'Guest account',
    account_signedIn: 'Signed in',
    projects_eyebrow: 'Projects',
    projects_heading: 'Your study spaces',
    projects_empty: 'No projects yet. Add a subject to begin.',
    projects_minutesLogged: '{n} minutes logged · {open}/{total} open tasks',
    projects_edit: 'Edit',
    projects_delete: 'Delete',
    projects_renamePrompt: 'Rename project',
    projects_deleteConfirm: 'Delete {name}, all its tasks, and all its sessions?',
    addProject_eyebrow: 'Add project',
    addProject_heading: 'Create a new subject',
    addProject_nameLabel: 'Project name',
    addProject_namePlaceholder: 'Ex. Organic chemistry',
    addProject_colorLabel: 'Color',
    color_teal: 'Teal', color_green: 'Green', color_berry: 'Berry', color_orange: 'Orange', color_blue: 'Blue', color_purple: 'Purple',
    color_red: 'Red', color_yellow: 'Yellow', color_pink: 'Pink', color_indigo: 'Indigo', color_brown: 'Brown', color_gray: 'Gray',
    addProject_categoryLabel: 'Life area',
    category_ecole: 'School', category_parascolaire: 'Extracurricular', category_personnel: 'Personal',
    projects_groupEmpty: 'No projects here yet.',
    addProject_submit: 'Create project',
    data_eyebrow: 'Data',
    data_heading: 'Import / export',
    data_export: 'Export backup',
    data_import: 'Import backup',
    data_reset: 'Reset everything',
    data_helper: 'Your projects, tasks, settings, and study history are automatically saved to your account.',
    data_resetConfirm: 'Reset all saved projects, tasks, sessions, and timer settings?',
    data_importSuccess: 'Backup imported successfully.',
    data_importFail: 'That file could not be imported.',
    dashboard_eyebrow: 'Dashboard',
    dashboard_heading: 'Your study buddy, all in one place',
    dashboard_subtitle: 'Pick a subject, start studying, and keep track of everything in one place.',
    topbar_sidebarAria: 'Open or close sidebar',
    topbar_themeAria: 'Toggle dark mode',
    timer_eyebrow: 'Timer',
    timer_noProject: 'No project selected',
    timer_focusMode: 'Focus mode',
    timer_breakMode: 'Break mode',
    timer_remaining: 'Remaining',
    timer_chooseProject: 'Choose a project and start your next session.',
    timer_stayWithTask: 'Stay with this task until the timer ends.',
    timer_breakReady: 'Break is ready whenever you are.',
    timer_shortRecovery: 'Short recovery before the next focus block.',
    timer_start: 'Start',
    timer_pause: 'Pause',
    timer_reset: 'Reset',
    timer_skipBreak: 'Skip break',
    preset_focus25: 'Focus 25',
    preset_classicPomodoro: 'Classic Pomodoro',
    preset_deepWork45: 'Deep work 45',
    preset_longStudy: 'Long study block',
    preset_sprint60: 'Sprint 60',
    preset_examPrep: 'Exam preparation',
    timer_focusMinLabel: 'Focus (min)',
    timer_breakMinLabel: 'Break (min)',
    timer_apply: 'Apply',
    timer_soundToggle: 'Sound on when timer ends',
    timer_focusModeAria: 'Enter focus mode (fullscreen)',
    focus_banner: '📵 Put your phone aside and focus on your task.',
    focus_exitAria: 'Exit focus mode',
    alert_selectProjectFirst: 'Create or select a project first.',
    alert_selectOrCreateProject: 'Select or create a project first.',
    today_eyebrow: 'Today',
    today_heading: 'Live study summary',
    stats_focusedMinutes: 'Focused minutes',
    stats_completedSessions: 'Completed sessions',
    stats_selectedProject: 'Selected project',
    stats_currentBreak: 'Current break',
    breakdown_eyebrow: 'Breakdown',
    breakdown_heading: 'Time by project',
    breakdown_empty: 'Project totals will appear after your first saved session.',
    consistency_eyebrow: 'Consistency',
    consistency_heading: 'Heatmap & streaks',
    streak_current: 'Current streak',
    streak_best: 'Best streak',
    streak_last30: 'Last 30 days',
    streak_active: '{n} active',
    streak_days: '{n} day',
    streak_days_plural: '{n} days',
    heatmap_helper: 'Each square represents one of the last 30 days. Darker tiles mean more focused minutes.',
    heatmap_helper_dark: 'Each square represents one of the last 30 days. Lighter tiles mean more focused minutes.', // dark theme: more study = lighter tile
    goal_eyebrow: 'Weekly goal',
    goal_heading: 'Set a target',
    goal_targetLabel: 'Target minutes / week',
    goal_save: 'Save goal',
    goal_minLeft: '{n} min left',
    goal_complete: 'Goal complete',
    goal_keepGoing: 'Keep going to reach your weekly target.',
    goal_niceWork: 'Nice work! You reached this week’s goal.',
    tasks_eyebrow: 'Tasks',
    tasks_heading: 'Project task board',
    tasks_selectProject: 'Select a project to manage tasks.',
    tasks_noTasks: 'No tasks yet for this project. Add one above to start planning your work.',
    tasks_taskLabel: 'Task',
    tasks_taskPlaceholder: 'Ex. Finish chapter 5 review questions',
    tasks_deadlineLabel: 'Deadline',
    tasks_priorityLabel: 'Priority',
    priority_low: 'Low', priority_medium: 'Medium', priority_high: 'High',
    tasks_addTask: 'Add task',
    tasks_openTotal: '{open} open · {total} total tasks',
    tasks_renamePrompt: 'Edit task name',
    tasks_editDeadlinePrompt: 'Edit deadline (YYYY-MM-DD) or leave blank to remove',
    tasks_editPriorityPrompt: 'Priority: low, medium, or high',
    tasks_completed: 'Completed',
    tasks_open: 'Open',
    subtasks_toggle: 'Sub-tasks',
    subtasks_progress: '{done}/{total} sub-tasks',
    subtasks_addPlaceholder: 'Add a sub-task…',
    subtasks_add: 'Add',
    subtasks_empty: 'No sub-tasks yet. Break this task into smaller pieces below.',
    subtasks_markComplete: 'Mark sub-task complete',
    subtasks_markIncomplete: 'Mark sub-task incomplete',
    subtasks_deleteAria: 'Delete sub-task',
    subtasks_renamePrompt: 'Edit sub-task name',
    subtasks_dragAria: 'Drag to reorder sub-task',
    tasks_due: 'Due {date}',
    tasks_noDeadline: 'No deadline',
    tasks_markComplete: 'Mark task complete',
    tasks_markIncomplete: 'Mark task incomplete',
    deadlines_eyebrow: 'Deadlines',
    deadlines_heading: 'Coming up next',
    deadlines_empty: 'No upcoming deadlines yet. Add due dates to tasks so this section can guide your study schedule.',
    deadlines_helper: 'Deadlines come from tasks inside each project and are sorted by the soonest due date.',
    deadline_meta: '{name} · Due {date}',
    deadline_late: '{n} day late',
    deadline_late_plural: '{n} days late',
    deadline_today: 'Today',
    deadline_oneDayLeft: '1 day left',
    deadline_daysLeft: '{n} days left',
    history_eyebrow: 'History',
    history_heading: 'Recent sessions',
    history_empty: 'Complete a focus session to build your study log.',
    history_focusLabel: 'focus',
    weekly_eyebrow: 'Weekly view',
    weekly_heading: 'Last 7 days',
    weekly_helper: 'This graph updates from your saved session history.',
    nav_dashboard: 'Dashboard',
    nav_analytics: 'Analytics',
    an_scopeLabel: 'Show',
    an_scopeAll: 'All spheres',
    an_noData: 'Complete a few focus sessions and your analytics will appear here.',
    an_notEnough: 'Not enough data yet.',
    an_needDays: 'Needs at least {n} complete day of history.',
    an_needDays_plural: 'Needs at least {n} complete days of history.',
    an_needWeeks: 'Needs at least {n} complete week of history.',
    an_needWeeks_plural: 'Needs at least {n} complete weeks of history.',
    an_pctValue: '{n}%',
    an_weeksCount: '{n} week',
    an_weeksCount_plural: '{n} weeks',
    an_pLess: 'p < 0.001',
    an_pEquals: 'p = {p}',
    an_min: 'min',
    an_basedOnDays: 'Based on {n} complete day (today not included).',
    an_basedOnDays_plural: 'Based on {n} complete days (today not included).',
    an_weeksNote: 'Weeks run Monday to Sunday and only complete weeks are counted.',
    an_daily_eyebrow: 'Overview',
    an_daily_heading: 'Minutes per day',
    an_mean: 'Mean',
    an_median: 'Median',
    an_sd: 'Standard deviation',
    an_daily_help: 'Days without studying count as 0. A high standard deviation means your days vary a lot.',
    an_weekday_eyebrow: 'Weekly rhythm',
    an_weekday_heading: 'Best and worst day',
    an_bestDay: 'Best day',
    an_worstDay: 'Worst day',
    an_best: 'Best',
    an_worst: 'Worst',
    an_avgMin: '{n} min on average',
    an_weekday_even: 'Every day of the week looks the same so far.',
    an_we_eyebrow: 'Weekdays vs weekends',
    an_we_heading: 'Do you study differently on weekends?',
    an_weekdays: 'Weekdays (Mon–Fri)',
    an_weekends: 'Weekends (Sat–Sun)',
    an_perDay: 'min per day',
    an_daysCounted: '{n} days',
    an_we_weekendMore: 'You study significantly more on weekends, about {n} min more per day.',
    an_we_weekdayMore: 'You study significantly more on weekdays, about {n} min more per day.',
    an_we_same: 'No significant difference. The gap could be due to chance.',
    an_we_flat: 'Your weekday and weekend totals show no variation to test.',
    an_we_test: 'Welch t-test: t = {t}, df = {df}, {p}',
    an_we_need: 'Needs at least 2 weekdays and 2 weekend days of history.',
    an_goal_eyebrow: 'Weekly goal',
    an_goal_heading: 'Goal attainment',
    an_goal_detail: 'You reached your {goal}-minute goal in {hit} of {weeks} weeks.',
    an_goal_help: 'Your current goal is applied to every past week.',
    an_trend_eyebrow: 'Trend',
    an_trend_heading: 'Are you studying more or less over time?',
    an_slope: 'Slope',
    an_slopeUnit: 'min / week',
    an_r2: 'R²',
    an_pValue: 'p-value',
    an_trend_up: 'Your weekly study time is trending up, by about {n} min each week.',
    an_trend_down: 'Your weekly study time is trending down, by about {n} min each week.',
    an_trend_flat: 'No clear trend. Week-to-week changes are within normal variation.',
    an_trend_help: 'R² is the share of week-to-week changes the straight line explains, from 0% to 100%.',
    an_legend_hit: 'Goal reached',
    an_legend_miss: 'Below goal',
    an_legend_goal: 'Goal',
    an_legend_trend: 'Trend line',
    an_legend_fc: 'Forecast',
    an_chartLabel: 'Weekly study minutes for the last {n} weeks with trend line and forecast',
    an_next: 'Next',
    an_fc_eyebrow: 'Forecast',
    an_fc_heading: 'Next week',
    an_fc_ma: 'Moving average (last {n} weeks)',
    an_fc_ses: 'Exponential smoothing (α = {a})',
    an_fc_vsGoal: 'The average of the two is {pct}% of your {goal}-minute goal.',
    an_fc_help: 'Both methods average past weeks and give more weight to recent ones. Use them as a rough guide.',
    an_fc_needMore: 'Exponential smoothing needs at least 3 complete weeks.',
    an_streak_eyebrow: 'Consistency',
    an_streak_heading: 'Streak analysis',
    an_streak_avg: 'Average streak',
    an_streak_count: 'Streaks',
    an_streak_longest: 'Longest',
    an_days: '{n} days',
    an_streak_ongoing: 'Your current streak ({n} days) is still running, so it is not counted as ended.',
    an_streak_tableTitle: 'After studying N days in a row, how often do you study again the next day?',
    an_col_after: 'After day',
    an_col_chance: 'Keeps going',
    an_col_sample: 'Streaks seen',
    an_streak_small: 'Fewer than 5 streaks reached these days, so treat those percentages with caution.',
    an_streak_none: 'No streak yet. Study two days in a row to start one.',
    an_plan_eyebrow: 'Plan vs reality',
    an_plan_heading: 'Actual vs planned minutes per sphere',
    an_plan_planned: 'Planned (weekly goal)',
    an_plan_actual: 'Actual (weekly average)',
    an_plan_thisWeek: 'This week so far: {n} min',
    an_plan_ratio: '{pct}% of plan',
    an_plan_noWeeks: 'Needs a complete week to average.',
    an_plan_help: 'Planned minutes are the weekly goal you set for each sphere.',
    an_late_eyebrow: 'Deadlines',
    an_late_heading: 'Late tasks',
    an_late_avg: 'Average days overdue',
    an_late_count: 'Late tasks',
    an_late_open: 'Still open: {n} (about {d} days overdue)',
    an_late_done: 'Finished late: {n} (about {d} days late)',
    an_late_none: 'No late tasks. Nice work.',
    an_late_noDeadlines: 'No tasks with a deadline yet.',
    an_late_legacy: '{n} completed task(s) were finished before completion dates were recorded, so they can’t be checked.',
    an_tasks_eyebrow: 'Tasks',
    an_proj_heading: 'Completion rate per project',
    an_proj_done: '{done} of {total} done',
    an_proj_none: 'No tasks yet.',
    an_sub_heading: 'Do subtasks help you finish?',
    an_sub_with: 'Tasks with subtasks',
    an_sub_without: 'Tasks without subtasks',
    an_sub_better: 'Tasks with subtasks get finished more often.',
    an_sub_worse: 'Tasks without subtasks get finished more often.',
    an_sub_equal: 'Both kinds of tasks are finished at the same rate.',
    an_sub_sig: 'The gap is statistically significant ({p}).',
    an_sub_ns: 'The gap is too small to rule out chance ({p}). Add more tasks to be sure.',
    an_sub_need: 'Needs tasks both with and without subtasks.',
    an_sub_done: '{done} of {n} done',
    // "Pause my progress" (term break)
    pause_eyebrow: 'Term break',
    pause_heading: 'Pause my progress',
    pause_open: 'Pause',
    pause_openAria: 'Pause my progress: open the explanation',
    pause_offDetail: 'The pause is off. Your progress is tracked as usual.',
    pause_how_heading: 'How it works',
    pause_how_who: 'For the term break: once your final exams are over, you can rest without losing your progress.',
    pause_how_streak: 'Streaks: paused days are frozen. Your streak neither grows nor breaks until you resume.',
    pause_how_goal: 'Weekly goal: a week with a paused day doesn\u2019t count toward your goal, missed or reached.',
    pause_how_stats: 'Stats: paused days, and weeks with a paused day, are left out of your averages, trend and forecast.',
    pause_how_study: 'Sessions you start during the pause are saved (history, today\u2019s minutes, charts) but never count toward your streak or stats.',
    pause_how_startDay: 'The day you turn on the pause: sessions done before, or already running when you paused, still count. Sessions started after don\u2019t.',
    pause_how_resume: 'Resume whenever you want: tracking starts again that same day, and your paused days stay left out.',
    pause_close: 'Close',
    // Warning when a new study session starts during the pause
    pauseStart_eyebrow: 'Pause is on',
    pauseStart_title: 'Your progress is paused',
    pauseStart_message: 'This session will be saved in your history, but it will never count toward your streak, weekly goal or stats, even if you resume later.',
    pauseStart_start: 'Start anyway',
    pauseStart_resume: 'Resume progress and start',
    pauseStart_cancel: 'Cancel',
    pause_dataNote: 'Only the start and end dates of your pause are saved, plus a \u201cduring pause\u201d mark on sessions started while paused.',
    pause_statusOn: 'On',
    pause_statusOff: 'Off',
    pause_since: 'Paused from {date}: your streaks, weekly goal and stats are frozen until you resume.',
    pause_last: 'Last pause: {start} to {end}',
    pause_lastDay: 'Last pause: {start}',
    pause_start: 'Pause my progress',
    pause_resume: 'Resume',
    pause_chip: 'Paused',
    pause_goalPaused: 'Paused week',
    pause_goalPausedMsg: 'This week has paused days, so it won\u2019t count toward your goal, missed or reached.',
    pause_dayTitle: 'paused',
    pause_anNote: 'Paused days ({days}) and weeks that include a paused day ({weeks}) are left out of these statistics.'
  },
  fr: {
    skipToContent: 'Passer au contenu',
    langToggleLabel: 'EN',
    langToggleAria: 'Passer en anglais',
    auth_welcome: 'Bienvenue',
    auth_title: 'Connecte-toi à ton espace d\u2019étude',
    auth_subtitle: 'Chaque personne a son propre tableau de bord privé et synchronisé.',
    auth_google: 'Continuer avec Google',
    auth_orEmail: 'ou utilise ton courriel',
    auth_email: 'Courriel',
    auth_password: 'Mot de passe',
    auth_emailPlaceholder: 'toi@exemple.com',
    auth_passwordPlaceholder: 'Au moins 6 caractères',
    auth_forgotPassword: 'Mot de passe oublié?',
    auth_createAccount: 'Créer un compte',
    auth_signIn: 'Se connecter',
    auth_resetEyebrow: 'Réinitialisation',
    auth_resetHeading: 'Réinitialise ton mot de passe',
    auth_resetBody: 'Entre ton courriel et on t\u2019enverra un lien pour choisir un nouveau mot de passe.',
    auth_sendResetLink: 'Envoyer le lien',
    auth_backToSignIn: '← Retour à la connexion',
    auth_continueGuest: 'Continuer sans compte',
    auth_showPassword: 'Afficher le mot de passe',
    auth_hidePassword: 'Masquer le mot de passe',
    consent_accept: 'J\u2019accepte les',
    consent_terms: 'Conditions d\u2019utilisation',
    consent_and: 'et la',
    consent_privacy: 'Politique de confidentialité',
    consent_analytics: 'Facultatif\u00a0: autoriser les statistiques d\u2019utilisation (Google Analytics).',
    consent_required: 'Accepte les Conditions d\u2019utilisation et la Politique de confidentialité pour créer un compte.',
    consent_declined: 'Tu dois accepter les Conditions d\u2019utilisation et la Politique de confidentialité pour utiliser Cégep Tracker.',
    gate_eyebrow: 'Avant de continuer',
    gate_title: 'Conditions d\u2019utilisation et confidentialité',
    gate_body: 'Pour utiliser Cégep Tracker, lis et accepte nos Conditions d\u2019utilisation et notre Politique de confidentialité.',
    gate_minor: 'Si tu as moins de 14\u00a0ans, un parent ou un tuteur doit accepter à ta place.',
    gate_accept: 'Accepter et continuer',
    gate_decline: 'Refuser et se déconnecter',
    privacy_eyebrow: 'Confidentialité',
    privacy_heading: 'Confidentialité et légal',
    privacy_analyticsLabel: 'Autoriser les statistiques d\u2019utilisation (Google Analytics)',
    about_eyebrow: '\u00c0 propos',
    about_heading: 'Pourquoi \u00e7a marche',
    about_body: 'D\u2019o\u00f9 vient chaque fonctionnalit\u00e9 et ce que la recherche en dit, avec les sources.',
    about_link: '\u00c0 propos et la science',
    about_infoAria: 'En savoir plus sur cette fonctionnalit\u00e9 (nouvel onglet)',
    timer_switchTo: 'Passer le minuteur \u00e0 {name}',
    timer_badge: 'Minuteur',
    confirm_cancel: 'Annuler',
    confirm_switchTitle: 'Changer la mati\u00e8re du minuteur\u00a0?',
    confirm_switchMessage: 'Le minuteur est en cours pour {from}. Le temps d\u00e9j\u00e0 \u00e9tudi\u00e9 ({minutes} min) sera cr\u00e9dit\u00e9 \u00e0 {from}, et le reste de la session comptera pour {to}.',
    confirm_switchMessageNoTime: 'Le minuteur est en cours pour {from}. Le reste de la session comptera pour {to}.',
    confirm_switchConfirm: 'Changer de mati\u00e8re',
    confirm_resetTitle: 'R\u00e9initialiser le minuteur\u00a0?',
    confirm_resetMessage: 'Le temps \u00e9tudi\u00e9 pendant cette session ne sera pas enregistr\u00e9.',
    confirm_resetMessagePartial: 'Le temps \u00e9tudi\u00e9 depuis le dernier changement de mati\u00e8re ne sera pas enregistr\u00e9.',
    confirm_durationTitle: 'Changer la dur\u00e9e du minuteur\u00a0?',
    confirm_durationMessage: 'Le minuteur sera r\u00e9initialis\u00e9 et le temps \u00e9tudi\u00e9 pendant cette session ne sera pas enregistr\u00e9.',
    confirm_durationConfirm: 'Changer la dur\u00e9e',
    confirm_deleteTitle: 'Supprimer ce projet\u00a0?',
    status_openingGoogle: 'Ouverture de Google…',
    status_creatingAccount: 'Création du compte…',
    status_signingIn: 'Connexion en cours…',
    status_continuingGuest: 'Connexion en tant qu\u2019invité…',
    status_couldNotStartGuest: 'Impossible de démarrer une session invité.',
    status_sendingReset: 'Envoi du lien en cours…',
    status_resetSent: 'Lien envoyé. Vérifie ton courriel.',
    status_syncing: 'Synchronisation…',
    status_synced: 'Synchronisé.',
    status_syncFailed: 'Échec de synchronisation, vérifie ta connexion.',
    status_guestSaved: 'Mode invité, enregistré sur cet appareil.',
    status_emailExistsSwitch: 'Un compte avec ce courriel existe déjà. Déconnecte-toi et connecte-toi avec celui-ci.',
    status_couldNotLink: 'Impossible de lier ce compte.',
    status_configPlaceholder: "L'app n'est pas encore configurée : remplace les valeurs firebaseConfig dans assets/app.js par tes vraies clés Firebase.",
    err_emailInUse: 'Un compte avec ce courriel existe déjà, essaie de te connecter.',
    err_invalidEmail: 'Cette adresse courriel semble invalide.',
    err_weakPassword: 'Le mot de passe doit contenir au moins 6 caractères.',
    err_wrongPassword: 'Mot de passe incorrect. Réessaie ou utilise « Mot de passe oublié? ».',
    err_userNotFound: 'Aucun compte trouvé avec ce courriel.',
    err_invalidCredential: 'Le courriel ou le mot de passe n\u2019a pas été accepté. Essaie « Mot de passe oublié? » si tu es certain\u00b7e que c\u2019est le bon compte.',
    err_tooManyRequests: 'Trop de tentatives. Attends un peu avant de réessayer.',
    err_networkFailed: 'Erreur réseau. Vérifie ta connexion et réessaie.',
    err_popupClosed: 'La fenêtre de connexion a été fermée.',
    err_popupBlocked: 'Ton navigateur a bloqué la fenêtre de connexion. Autorise les pop-ups pour Cégep Tracker.',
    err_accountExistsDifferentCred: 'Un compte existe déjà avec ce courriel via une autre méthode de connexion.',
    err_generic: 'Une erreur est survenue. Réessaie.',
    account_eyebrow: 'Compte',
    account_heading: 'Ton profil',
    account_guestWarning: 'Tu utilises un compte invité, ces données ne vivent que sur cet appareil/navigateur. Ajoute une connexion permanente pour les protéger :',
    account_linkGoogle: 'Lier un compte Google',
    account_linkEmail: 'Lier un compte courriel',
    account_signOut: 'Se déconnecter',
    account_guestLabel: 'Compte invité',
    account_signedIn: 'Connecté',
    projects_eyebrow: 'Projets',
    projects_heading: 'Tes espaces d\u2019étude',
    projects_empty: 'Aucun projet pour l\u2019instant. Ajoute une matière pour commencer.',
    projects_minutesLogged: '{n} minutes enregistrées · {open}/{total} tâches ouvertes',
    projects_edit: 'Modifier',
    projects_delete: 'Supprimer',
    projects_renamePrompt: 'Renommer le projet',
    projects_deleteConfirm: 'Supprimer {name}, toutes ses tâches et toutes ses sessions?',
    addProject_eyebrow: 'Ajouter un projet',
    addProject_heading: 'Créer une nouvelle matière',
    addProject_nameLabel: 'Nom du projet',
    addProject_namePlaceholder: 'Ex. Chimie organique',
    addProject_colorLabel: 'Couleur',
    color_teal: 'Sarcelle', color_green: 'Vert', color_berry: 'Baie', color_orange: 'Orange', color_blue: 'Bleu', color_purple: 'Violet',
    color_red: 'Rouge', color_yellow: 'Jaune', color_pink: 'Rose', color_indigo: 'Indigo', color_brown: 'Brun', color_gray: 'Gris',
    addProject_categoryLabel: 'Sphère de vie',
    category_ecole: 'École', category_parascolaire: 'Parascolaire', category_personnel: 'Personnel',
    projects_groupEmpty: 'Aucun projet ici pour l\u2019instant.',
    addProject_submit: 'Créer le projet',
    data_eyebrow: 'Données',
    data_heading: 'Importer / exporter',
    data_export: 'Exporter une sauvegarde',
    data_import: 'Importer une sauvegarde',
    data_reset: 'Tout réinitialiser',
    data_helper: 'Tes projets, tâches, réglages et historique d\u2019étude sont sauvegardés automatiquement dans ton compte.',
    data_resetConfirm: 'Réinitialiser tous les projets, tâches, sessions et réglages du minuteur enregistrés?',
    data_importSuccess: 'Sauvegarde importée avec succès.',
    data_importFail: 'Ce fichier n\u2019a pas pu être importé.',
    dashboard_eyebrow: 'Tableau de bord',
    dashboard_heading: 'Ton copain d\u2019étude, tout au même endroit',
    dashboard_subtitle: 'Choisis une matière, commence à étudier, et garde tout en un seul endroit.',
    topbar_sidebarAria: 'Ouvrir ou fermer le menu',
    topbar_themeAria: 'Basculer le mode sombre',
    timer_eyebrow: 'Minuteur',
    timer_noProject: 'Aucun projet sélectionné',
    timer_focusMode: 'Mode concentration',
    timer_breakMode: 'Mode pause',
    timer_remaining: 'Restant',
    timer_chooseProject: 'Choisis un projet et démarre ta prochaine session.',
    timer_stayWithTask: 'Reste concentré\u00b7e jusqu\u2019à la fin du minuteur.',
    timer_breakReady: 'La pause est prête quand tu veux.',
    timer_shortRecovery: 'Petite pause avant le prochain bloc de concentration.',
    timer_start: 'Démarrer',
    timer_pause: 'Pause',
    timer_reset: 'Réinitialiser',
    timer_skipBreak: 'Passer la pause',
    preset_focus25: 'Focus 25',
    preset_classicPomodoro: 'Pomodoro classique',
    preset_deepWork45: 'Travail profond 45',
    preset_longStudy: 'Long bloc d\u2019étude',
    preset_sprint60: 'Sprint 60',
    preset_examPrep: 'Préparation d\u2019examen',
    timer_focusMinLabel: 'Concentration (min)',
    timer_breakMinLabel: 'Pause (min)',
    timer_apply: 'Appliquer',
    timer_soundToggle: 'Son à la fin du minuteur',
    timer_focusModeAria: 'Passer en plein écran',
    focus_banner: '📵 Mets ton téléphone de côté et concentre-toi.',
    focus_exitAria: 'Quitter le plein écran',
    alert_selectProjectFirst: 'Crée ou sélectionne d\u2019abord un projet.',
    alert_selectOrCreateProject: 'Sélectionne ou crée d\u2019abord un projet.',
    today_eyebrow: 'Aujourd\u2019hui',
    today_heading: 'Résumé d\u2019étude en direct',
    stats_focusedMinutes: 'Minutes concentrées',
    stats_completedSessions: 'Sessions complétées',
    stats_selectedProject: 'Projet sélectionné',
    stats_currentBreak: 'Pause actuelle',
    breakdown_eyebrow: 'Répartition',
    breakdown_heading: 'Temps par projet',
    breakdown_empty: 'Les totaux par projet apparaîtront après ta première session enregistrée.',
    consistency_eyebrow: 'Constance',
    consistency_heading: 'Carte de chaleur et séries',
    streak_current: 'Série actuelle',
    streak_best: 'Meilleure série',
    streak_last30: '30 derniers jours',
    streak_active: '{n} actif(s)',
    streak_days: '{n} jour',
    streak_days_plural: '{n} jours',
    heatmap_helper: 'Chaque case représente un jour des 30 derniers jours. Plus la case est foncée, plus tu as étudié.',
    heatmap_helper_dark: 'Chaque case représente un jour des 30 derniers jours. Plus la case est pâle, plus tu as étudié.', // thème foncé : plus d’étude = case plus pâle
    goal_eyebrow: 'Objectif hebdomadaire',
    goal_heading: 'Fixe un objectif',
    goal_targetLabel: 'Minutes cibles / semaine',
    goal_save: 'Enregistrer l\u2019objectif',
    goal_minLeft: '{n} min restantes',
    goal_complete: 'Objectif atteint',
    goal_keepGoing: 'Continue pour atteindre ton objectif hebdomadaire.',
    goal_niceWork: 'Bravo! Tu as atteint ton objectif cette semaine.',
    tasks_eyebrow: 'Tâches',
    tasks_heading: 'Tableau des tâches du projet',
    tasks_selectProject: 'Sélectionne un projet pour gérer les tâches.',
    tasks_noTasks: 'Aucune tâche pour ce projet. Ajoutes-en une ci-dessus pour commencer à planifier.',
    tasks_taskLabel: 'Tâche',
    tasks_taskPlaceholder: 'Ex. Terminer les questions de révision du chapitre 5',
    tasks_deadlineLabel: 'Échéance',
    tasks_priorityLabel: 'Priorité',
    priority_low: 'Faible', priority_medium: 'Moyenne', priority_high: 'Élevée',
    tasks_addTask: 'Ajouter une tâche',
    tasks_openTotal: '{open} ouvertes · {total} tâches au total',
    tasks_renamePrompt: 'Modifier le nom de la tâche',
    tasks_editDeadlinePrompt: 'Modifier l\u2019échéance (AAAA-MM-JJ) ou laisser vide pour retirer',
    tasks_editPriorityPrompt: 'Priorité : faible, moyenne ou élevée',
    tasks_completed: 'Terminée',
    tasks_open: 'Ouverte',
    subtasks_toggle: 'Sous-tâches',
    subtasks_progress: '{done}/{total} sous-tâches',
    subtasks_addPlaceholder: 'Ajouter une sous-tâche…',
    subtasks_add: 'Ajouter',
    subtasks_empty: 'Aucune sous-tâche pour l\u2019instant. Décompose cette tâche en morceaux plus petits ci-dessous.',
    subtasks_markComplete: 'Marquer la sous-tâche comme terminée',
    subtasks_markIncomplete: 'Marquer la sous-tâche comme non terminée',
    subtasks_deleteAria: 'Supprimer la sous-tâche',
    subtasks_renamePrompt: 'Modifier le nom de la sous-tâche',
    subtasks_dragAria: 'Glisser pour réordonner la sous-tâche',
    tasks_due: 'Échéance {date}',
    tasks_noDeadline: 'Aucune échéance',
    tasks_markComplete: 'Marquer la tâche comme terminée',
    tasks_markIncomplete: 'Marquer la tâche comme non terminée',
    deadlines_eyebrow: 'Échéances',
    deadlines_heading: 'À venir',
    deadlines_empty: 'Aucune échéance à venir. Ajoute des dates d\u2019échéance à tes tâches pour que cette section guide ton horaire.',
    deadlines_helper: 'Les échéances proviennent des tâches de chaque projet et sont triées par date la plus proche.',
    deadline_meta: '{name} · Échéance {date}',
    deadline_late: '{n} jour de retard',
    deadline_late_plural: '{n} jours de retard',
    deadline_today: 'Aujourd\u2019hui',
    deadline_oneDayLeft: '1 jour restant',
    deadline_daysLeft: '{n} jours restants',
    history_eyebrow: 'Historique',
    history_heading: 'Sessions récentes',
    history_empty: 'Complète une session de concentration pour bâtir ton historique.',
    history_focusLabel: 'concentration',
    weekly_eyebrow: 'Vue hebdomadaire',
    weekly_heading: '7 derniers jours',
    weekly_helper: 'Ce graphique se met à jour à partir de ton historique de sessions enregistrées.',
    nav_dashboard: 'Tableau de bord',
    nav_analytics: 'Analytique',
    an_scopeLabel: 'Afficher',
    an_scopeAll: 'Toutes les sphères',
    an_noData: 'Termine quelques sessions de concentration et tes statistiques apparaîtront ici.',
    an_notEnough: 'Pas encore assez de données.',
    an_needDays: 'Il faut au moins {n} jour complet d’historique.',
    an_needDays_plural: 'Il faut au moins {n} jours complets d’historique.',
    an_needWeeks: 'Il faut au moins {n} semaine complète d’historique.',
    an_needWeeks_plural: 'Il faut au moins {n} semaines complètes d’historique.',
    an_pctValue: '{n} %',
    an_weeksCount: '{n} semaine',
    an_weeksCount_plural: '{n} semaines',
    an_pLess: 'p < 0,001',
    an_pEquals: 'p = {p}',
    an_min: 'min',
    an_basedOnDays: 'Basé sur {n} jour complet (aujourd’hui exclu).',
    an_basedOnDays_plural: 'Basé sur {n} jours complets (aujourd’hui exclu).',
    an_weeksNote: 'Les semaines vont du lundi au dimanche et seules les semaines complètes sont comptées.',
    an_daily_eyebrow: 'Vue d’ensemble',
    an_daily_heading: 'Minutes par jour',
    an_mean: 'Moyenne',
    an_median: 'Médiane',
    an_sd: 'Écart-type',
    an_daily_help: 'Les jours sans étude comptent pour 0. Un écart-type élevé signifie que tes journées varient beaucoup.',
    an_weekday_eyebrow: 'Rythme de la semaine',
    an_weekday_heading: 'Meilleur et pire jour',
    an_bestDay: 'Meilleur jour',
    an_worstDay: 'Pire jour',
    an_best: 'Meilleur',
    an_worst: 'Pire',
    an_avgMin: '{n} min en moyenne',
    an_weekday_even: 'Tous les jours de la semaine se ressemblent pour l’instant.',
    an_we_eyebrow: 'Semaine vs fin de semaine',
    an_we_heading: 'Étudies-tu différemment la fin de semaine ?',
    an_weekdays: 'En semaine (lun–ven)',
    an_weekends: 'Fin de semaine (sam–dim)',
    an_perDay: 'min par jour',
    an_daysCounted: '{n} jours',
    an_we_weekendMore: 'Tu étudies significativement plus la fin de semaine, environ {n} min de plus par jour.',
    an_we_weekdayMore: 'Tu étudies significativement plus en semaine, environ {n} min de plus par jour.',
    an_we_same: 'Aucune différence significative. L’écart pourrait être dû au hasard.',
    an_we_flat: 'Tes totaux de semaine et de fin de semaine ne varient pas, il n’y a rien à tester.',
    an_we_test: 'Test t de Welch : t = {t}, ddl = {df}, {p}',
    an_we_need: 'Il faut au moins 2 jours de semaine et 2 jours de fin de semaine d’historique.',
    an_goal_eyebrow: 'Objectif hebdomadaire',
    an_goal_heading: 'Atteinte de l’objectif',
    an_goal_detail: 'Tu as atteint ton objectif de {goal} minutes pendant {hit} semaines sur {weeks}.',
    an_goal_help: 'Ton objectif actuel est appliqué à toutes les semaines passées.',
    an_trend_eyebrow: 'Tendance',
    an_trend_heading: 'Étudies-tu de plus en plus ou de moins en moins ?',
    an_slope: 'Pente',
    an_slopeUnit: 'min / semaine',
    an_r2: 'R²',
    an_pValue: 'Valeur p',
    an_trend_up: 'Ton temps d’étude hebdomadaire est à la hausse, d’environ {n} min par semaine.',
    an_trend_down: 'Ton temps d’étude hebdomadaire est à la baisse, d’environ {n} min par semaine.',
    an_trend_flat: 'Aucune tendance claire. Les variations d’une semaine à l’autre restent normales.',
    an_trend_help: 'Le R² est la part des variations d’une semaine à l’autre que la droite explique, de 0 % à 100 %.',
    an_legend_hit: 'Objectif atteint',
    an_legend_miss: 'Sous l’objectif',
    an_legend_goal: 'Objectif',
    an_legend_trend: 'Droite de tendance',
    an_legend_fc: 'Prévision',
    an_chartLabel: 'Minutes d’étude par semaine sur les {n} dernières semaines, avec droite de tendance et prévision',
    an_next: 'Proch.',
    an_fc_eyebrow: 'Prévision',
    an_fc_heading: 'Semaine prochaine',
    an_fc_ma: 'Moyenne mobile ({n} dernières semaines)',
    an_fc_ses: 'Lissage exponentiel (α = {a})',
    an_fc_vsGoal: 'La moyenne des deux représente {pct} % de ton objectif de {goal} minutes.',
    an_fc_help: 'Les deux méthodes font la moyenne des semaines passées en donnant plus de poids aux récentes. C’est un repère approximatif.',
    an_fc_needMore: 'Le lissage exponentiel demande au moins 3 semaines complètes.',
    an_streak_eyebrow: 'Constance',
    an_streak_heading: 'Analyse des séries',
    an_streak_avg: 'Série moyenne',
    an_streak_count: 'Séries',
    an_streak_longest: 'Plus longue',
    an_days: '{n} jours',
    an_streak_ongoing: 'Ta série actuelle ({n} jours) est toujours en cours, donc elle n’est pas comptée comme terminée.',
    an_streak_tableTitle: 'Après N jours d’étude de suite, à quelle fréquence étudies-tu encore le lendemain ?',
    an_col_after: 'Après le jour',
    an_col_chance: 'Elle continue',
    an_col_sample: 'Séries vues',
    an_streak_small: 'Moins de 5 séries ont atteint ces jours, donc ces pourcentages sont à prendre avec prudence.',
    an_streak_none: 'Aucune série pour l’instant. Étudie deux jours de suite pour en commencer une.',
    an_plan_eyebrow: 'Plan vs réalité',
    an_plan_heading: 'Minutes réelles vs planifiées par sphère',
    an_plan_planned: 'Planifié (objectif hebdomadaire)',
    an_plan_actual: 'Réel (moyenne hebdomadaire)',
    an_plan_thisWeek: 'Cette semaine jusqu’ici : {n} min',
    an_plan_ratio: '{pct} % du plan',
    an_plan_noWeeks: 'Il faut une semaine complète pour calculer une moyenne.',
    an_plan_help: 'Les minutes planifiées sont l’objectif hebdomadaire que tu as fixé pour chaque sphère.',
    an_late_eyebrow: 'Échéances',
    an_late_heading: 'Tâches en retard',
    an_late_avg: 'Jours de retard en moyenne',
    an_late_count: 'Tâches en retard',
    an_late_open: 'Encore ouvertes : {n} (environ {d} jours de retard)',
    an_late_done: 'Terminées en retard : {n} (environ {d} jours de retard)',
    an_late_none: 'Aucune tâche en retard. Beau travail.',
    an_late_noDeadlines: 'Aucune tâche avec échéance pour l’instant.',
    an_late_legacy: '{n} tâche(s) terminée(s) l’ont été avant l’enregistrement des dates de complétion, donc elles ne peuvent pas être vérifiées.',
    an_tasks_eyebrow: 'Tâches',
    an_proj_heading: 'Taux de complétion par projet',
    an_proj_done: '{done} sur {total} terminées',
    an_proj_none: 'Aucune tâche pour l’instant.',
    an_sub_heading: 'Les sous-tâches t’aident-elles à finir ?',
    an_sub_with: 'Tâches avec sous-tâches',
    an_sub_without: 'Tâches sans sous-tâches',
    an_sub_better: 'Les tâches avec sous-tâches sont terminées plus souvent.',
    an_sub_worse: 'Les tâches sans sous-tâches sont terminées plus souvent.',
    an_sub_equal: 'Les deux types de tâches sont terminés au même rythme.',
    an_sub_sig: 'L’écart est statistiquement significatif ({p}).',
    an_sub_ns: 'L’écart est trop petit pour exclure le hasard ({p}). Ajoute plus de tâches pour en être sûr.',
    an_sub_need: 'Il faut des tâches avec et sans sous-tâches.',
    an_sub_done: '{done} sur {n} terminées',
    // « Mettre ma progression en pause » (fin de session)
    pause_eyebrow: 'Fin de session',
    pause_heading: 'Mettre ma progression en pause',
    pause_open: 'Pause',
    pause_openAria: 'Mettre ma progression en pause\u00a0: ouvrir l\u2019explication',
    pause_offDetail: 'La pause est d\u00e9sactiv\u00e9e. Ta progression est suivie normalement.',
    pause_how_heading: 'Comment \u00e7a marche',
    pause_how_who: 'Pour la fin de session\u00a0: une fois tes examens finaux termin\u00e9s, tu peux te reposer sans perdre ta progression.',
    pause_how_streak: 'S\u00e9ries\u00a0: les jours de pause sont gel\u00e9s. Ta s\u00e9rie ne monte pas et ne se brise pas jusqu\u2019\u00e0 ta reprise.',
    pause_how_goal: 'Objectif hebdomadaire\u00a0: une semaine qui contient un jour de pause ne compte pas dans ton objectif, ni manqu\u00e9 ni atteint.',
    pause_how_stats: 'Statistiques\u00a0: les jours de pause et les semaines qui contiennent un jour de pause sont exclus de tes moyennes, de ta tendance et de ta pr\u00e9vision.',
    pause_how_study: 'Les sessions que tu commences pendant la pause sont enregistr\u00e9es (historique, minutes du jour, graphiques), mais ne comptent jamais dans ta s\u00e9rie ni tes statistiques.',
    pause_how_startDay: 'Le jour o\u00f9 tu actives la pause\u00a0: les sessions faites avant, ou d\u00e9j\u00e0 en cours au moment de la pause, comptent quand m\u00eame. Celles commenc\u00e9es apr\u00e8s, non.',
    pause_how_resume: 'Reprends quand tu veux\u00a0: le suivi recommence le jour m\u00eame, et tes jours de pause restent exclus.',
    pause_close: 'Fermer',
    // Avertissement quand une nouvelle session d'étude commence pendant la pause
    pauseStart_eyebrow: 'Pause activ\u00e9e',
    pauseStart_title: 'Ta progression est en pause',
    pauseStart_message: 'Cette session sera enregistr\u00e9e dans ton historique, mais elle ne comptera jamais dans ta s\u00e9rie, ton objectif hebdomadaire ni tes statistiques, m\u00eame si tu reprends ta progression plus tard.',
    pauseStart_start: 'Commencer quand m\u00eame',
    pauseStart_resume: 'Reprendre ma progression et commencer',
    pauseStart_cancel: 'Annuler',
    pause_dataNote: 'Seules les dates de d\u00e9but et de fin de ta pause sont enregistr\u00e9es, ainsi qu\u2019une marque \u00ab\u00a0pendant la pause\u00a0\u00bb sur les sessions commenc\u00e9es en pause.',
    pause_statusOn: 'Activ\u00e9e',
    pause_statusOff: 'D\u00e9sactiv\u00e9e',
    pause_since: 'En pause \u00e0 partir du {date}\u00a0: tes s\u00e9ries, ton objectif hebdomadaire et tes statistiques sont gel\u00e9s jusqu\u2019\u00e0 ta reprise.',
    pause_last: 'Derni\u00e8re pause\u00a0: du {start} au {end}',
    pause_lastDay: 'Derni\u00e8re pause\u00a0: le {start}',
    pause_start: 'Mettre en pause',
    pause_resume: 'Reprendre',
    pause_chip: 'En pause',
    pause_goalPaused: 'Semaine en pause',
    pause_goalPausedMsg: 'Cette semaine contient des jours de pause\u00a0: elle ne comptera pas dans ton objectif, ni manqu\u00e9 ni atteint.',
    pause_dayTitle: 'en pause',
    pause_anNote: 'Les jours de pause ({days}) et les semaines qui contiennent un jour de pause ({weeks}) sont exclus de ces statistiques.'
  }
};

// --- Life-sphere terminology overrides ---------------------------------
// Each life sphere (école / parascolaire / personnel) reuses the exact same
// screens and data as the dashboard, but relabels the headings/fields so the
// wording matches that sphere. Keys not listed here simply fall back to the
// base I18N dictionary above (see t()).
const SPHERE_OVERRIDES = {
  analytics: {
    en: { dashboard_eyebrow: 'Analytics', dashboard_heading: 'Your study numbers', dashboard_subtitle: 'Spot patterns in how you study and see where your time goes.' },
    fr: { dashboard_eyebrow: 'Analytique', dashboard_heading: 'Tes chiffres d’étude', dashboard_subtitle: 'Repère les tendances dans ta façon d’étudier et vois où va ton temps.' }
  },
  ecole: {
    en: {
      dashboard_eyebrow: 'School', dashboard_heading: 'Your academic command center', dashboard_subtitle: 'Track your school projects, homework, exams and study time in one place.',
      projects_eyebrow: 'School projects', projects_heading: 'Your academic subjects', projects_empty: 'No school projects yet. Add a subject to begin.', projects_groupEmpty: 'No school projects here yet.',
      addProject_eyebrow: 'Add school project', addProject_heading: 'Create a new subject', addProject_submit: 'Create school project',
      timer_eyebrow: 'Study time', today_heading: "Today's study summary",
      stats_focusedMinutes: 'Study minutes', stats_completedSessions: 'Study sessions', stats_selectedProject: 'Selected subject',
      breakdown_heading: 'Study time by subject',
      consistency_eyebrow: 'Study consistency', consistency_heading: 'Study streaks',
      goal_eyebrow: 'Academic goals', goal_heading: 'Set a study target', goal_targetLabel: 'Target study minutes / week',
      tasks_eyebrow: 'Homework', tasks_heading: 'Homework & exams', tasks_taskLabel: 'Homework / exam',
      deadlines_eyebrow: 'Exams & deadlines',
      history_eyebrow: 'Study history', history_heading: 'Recent study sessions',
      weekly_heading: 'Study time this week'
    },
    fr: {
      dashboard_eyebrow: 'École', dashboard_heading: 'Ton centre scolaire, tout au même endroit', dashboard_subtitle: 'Suis tes projets scolaires, devoirs, examens et temps d\u2019étude en un seul endroit.',
      projects_eyebrow: 'Projets scolaires', projects_heading: 'Tes matières scolaires', projects_empty: 'Aucun projet scolaire pour l\u2019instant. Ajoute une matière pour commencer.', projects_groupEmpty: 'Aucun projet scolaire ici pour l\u2019instant.',
      addProject_eyebrow: 'Ajouter un projet scolaire', addProject_heading: 'Créer une nouvelle matière', addProject_submit: 'Créer le projet scolaire',
      timer_eyebrow: 'Temps d\u2019étude', today_heading: 'Résumé d\u2019étude du jour',
      stats_focusedMinutes: 'Temps d\u2019étude', stats_completedSessions: 'Sessions d\u2019étude', stats_selectedProject: 'Matière sélectionnée',
      breakdown_heading: 'Temps d\u2019étude par matière',
      consistency_eyebrow: 'Constance d\u2019étude', consistency_heading: 'Séries d\u2019étude',
      goal_eyebrow: 'Objectifs académiques', goal_heading: 'Fixe un objectif d\u2019étude', goal_targetLabel: 'Minutes d\u2019étude cibles / semaine',
      tasks_eyebrow: 'Devoirs', tasks_heading: 'Devoirs et examens', tasks_taskLabel: 'Devoir / examen',
      deadlines_eyebrow: 'Examens et échéances',
      history_eyebrow: 'Historique d\u2019étude', history_heading: 'Sessions d\u2019étude récentes',
      weekly_heading: 'Temps d\u2019étude cette semaine'
    }
  },
  parascolaire: {
    en: {
      dashboard_eyebrow: 'Extracurricular', dashboard_heading: 'Your activities, all in one place', dashboard_subtitle: 'Track your extracurricular projects, trainings, events and implications.',
      projects_eyebrow: 'Extracurricular activities', projects_heading: 'Your activities & projects', projects_empty: 'No activities yet. Add one to begin.', projects_groupEmpty: 'No activities here yet.',
      addProject_eyebrow: 'Add activity', addProject_heading: 'Create a new activity', addProject_submit: 'Create activity',
      timer_eyebrow: 'Activity', today_heading: "Today's activity summary",
      stats_focusedMinutes: 'Activities minutes', stats_completedSessions: 'Activity sessions', stats_selectedProject: 'Selected activity',
      breakdown_heading: 'Time by activity',
      consistency_eyebrow: 'Activity', consistency_heading: 'Activity streaks',
      goal_eyebrow: 'Activity goals', goal_heading: 'Set an implication target', goal_targetLabel: 'Target activites minutes / week',
      tasks_eyebrow: 'Activites', tasks_heading: 'Activites & events', tasks_taskLabel: 'Activity / event',
      deadlines_eyebrow: 'Events',
      history_eyebrow: 'Activity history', history_heading: 'Recent activities',
      weekly_heading: 'Activity time this week'
    },
    fr: {
      dashboard_eyebrow: 'Parascolaire', dashboard_heading: 'Tes activités parascolaires, tout au même endroit', dashboard_subtitle: 'Suis tes activités parascolaires, entraînements, événements et ton implication.',
      projects_eyebrow: 'Activités parascolaires', projects_heading: 'Tes activités et projets', projects_empty: 'Aucune activité pour l\u2019instant. Ajoutes-en une pour commencer.', projects_groupEmpty: 'Aucune activité ici pour l\u2019instant.',
      addProject_eyebrow: 'Ajouter une activité', addProject_heading: 'Créer une nouvelle activité', addProject_submit: 'Créer l\u2019activité',
      timer_eyebrow: 'Activité', today_heading: 'Résumé d\u2019activité du jour',
      stats_focusedMinutes: "Minutes d'activité", stats_completedSessions: 'Séances d\u2019activités', stats_selectedProject: 'Activité sélectionnée',
      breakdown_heading: 'Temps par activité',
      consistency_eyebrow: "Constance d'implication", consistency_heading: "Séries d'activités",
      goal_eyebrow: 'Objectifs liés aux activités', goal_heading: 'Fixe un objectif d\u2019implication', goal_targetLabel: "Minutes d'implications cibles / semaine",
      tasks_eyebrow: 'Activités', tasks_heading: 'Activités et événements', tasks_taskLabel: 'Activité / événement',
      deadlines_eyebrow: 'Événements',
      history_eyebrow: 'Historique des activités', history_heading: 'Activités récentes',
      weekly_heading: "Temps d'implication cette semaine"
    }
  },
  personnel: {
    en: {
      dashboard_eyebrow: 'Personal', dashboard_heading: 'Your personal growth, all in one place', dashboard_subtitle: 'Track your personal projects, habits, well-being and personal development.',
      projects_eyebrow: 'Personal projects', projects_heading: 'Your personal projects', projects_empty: 'No personal projects yet. Add one to begin.', projects_groupEmpty: 'No personal projects here yet.',
      addProject_eyebrow: 'Add personal project', addProject_heading: 'Create a new personal project', addProject_submit: 'Create personal project',
      timer_eyebrow: 'Personal time', today_heading: "Today's personal summary",
      stats_focusedMinutes: 'Personal minutes', stats_completedSessions: 'Sessions completed', stats_selectedProject: 'Selected project',
      breakdown_heading: 'Time by project',
      consistency_eyebrow: 'Consistency', consistency_heading: 'Habit streaks',
      goal_eyebrow: 'Personal goals', goal_heading: 'Set a personal target', goal_targetLabel: 'Target minutes / week',
      tasks_eyebrow: 'Habits', tasks_heading: 'Habits & personal activities', tasks_taskLabel: 'Habit / activity',
      deadlines_eyebrow: 'Personal deadlines',
      history_eyebrow: 'Personal history', history_heading: 'Recent activity',
      weekly_heading: 'Time this week'
    },
    fr: {
      dashboard_eyebrow: 'Personnel', dashboard_heading: 'Ton développement personnel, tout au même endroit', dashboard_subtitle: 'Suis tes projets personnels, habitudes, bien-être et développement personnel.',
      projects_eyebrow: 'Projets personnels', projects_heading: 'Tes projets personnels', projects_empty: 'Aucun projet personnel pour l\u2019instant. Ajoutes-en un pour commencer.', projects_groupEmpty: 'Aucun projet personnel ici pour l\u2019instant.',
      addProject_eyebrow: 'Ajouter un projet personnel', addProject_heading: 'Créer un nouveau projet personnel', addProject_submit: 'Créer le projet personnel',
      timer_eyebrow: 'Bien-être', today_heading: 'Résumé personnel du jour',
      stats_focusedMinutes: 'Minutes personnelles', stats_completedSessions: 'Séances complétées', stats_selectedProject: 'Projet sélectionné',
      breakdown_heading: 'Temps par projet',
      consistency_eyebrow: 'Constance', consistency_heading: 'Séries d\u2019habitudes',
      goal_eyebrow: 'Objectifs personnels', goal_heading: 'Fixe un objectif personnel', goal_targetLabel: 'Minutes cibles / semaine',
      tasks_eyebrow: 'Habitudes', tasks_heading: 'Habitudes et activités personnelles', tasks_taskLabel: 'Habitude / activité',
      deadlines_eyebrow: 'Échéances personnelles',
      history_eyebrow: 'Historique personnel', history_heading: 'Activités récentes',
      weekly_heading: 'Temps cette semaine'
    }
  }
};

const AUTH_QUOTES_BY_LANG = {
  en: [
    'Academic weapon loading...',
    'Focus mode: on.',
    'One thing at a time.',
    'Back at it.',
    'Your R-Score called. It wants attention.',
    'One step closer to not cramming.'
  ],
  fr: [
    'Chargement du mode acad\u00e9mique...',
    'Mode concentration\u00a0: activ\u00e9.',
    'Une chose \u00e0 la fois.',
    'On retourne au travail.',
    'Ta cote R a appel\u00e9. Elle veut de l\u2019attention.',
    'Un pas de plus vers moins de cram.'
  ]
};

function t(key, vars) {
  const lang = (state && state.settings && state.settings.language) || 'fr';
  const dict = I18N[lang] || I18N.en;
  const sphere = typeof currentRoute !== 'undefined' && currentRoute !== 'dashboard' ? SPHERE_OVERRIDES[currentRoute] : null;
  let text = (sphere && sphere[lang] && sphere[lang][key]) ?? (sphere && sphere.en && sphere.en[key]) ?? dict[key] ?? I18N.en[key] ?? key;
  if (vars) {
    Object.keys(vars).forEach((k) => {
      text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), vars[k]);
    });
  }
  return text;
}

function tPlural(baseKey, n) {
  const key = Math.abs(n) === 1 ? baseKey : `${baseKey}_plural`;
  return t(key, { n });
}

function currentLocale() {
  return state.settings.language === 'fr' ? 'fr-CA' : 'en-US';
}

function applyStaticTranslations() {
  document.documentElement.lang = state.settings.language;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
  });
  if (els.langToggleBtn) {
    els.langToggleBtn.textContent = t('langToggleLabel');
    els.langToggleBtn.setAttribute('aria-label', t('langToggleAria'));
  }
  if (els.langToggleBtnAuth) {
    els.langToggleBtnAuth.textContent = t('langToggleLabel');
    els.langToggleBtnAuth.setAttribute('aria-label', t('langToggleAria'));
  }
  if (els.langToggleBtnGate) {
    els.langToggleBtnGate.textContent = t('langToggleLabel');
    els.langToggleBtnGate.setAttribute('aria-label', t('langToggleAria'));
  }
  document.querySelectorAll('a[data-legal]').forEach((link) => {
    link.href = `${link.dataset.legal === 'privacy' ? 'privacy' : 'terms'}.html?lang=${state.settings.language}`;
  });
  document.querySelectorAll('a[data-about]').forEach((link) => {
    const anchor = link.dataset.about ? `#${link.dataset.about}` : '';
    link.href = `about.html?lang=${state.settings.language}${anchor}`;
  });
  if (els.projectColor) setProjectColorValue(els.projectColor.value);
}

async function setLanguage(lang) {
  if (lang !== 'en' && lang !== 'fr') return;
  state.settings.language = lang;
  try { localStorage.setItem('ct_lang', lang); } catch (e) { /* ignore */ }
  applyStaticTranslations();
  renderSphereNav();
  window.clearTimeout(quoteTimerId);
  quoteTimerId = null;
  startAuthQuotes();
  renderAll();
  safeRenderAccount();
  if (els.syncStatus && currentUser) {
    els.syncStatus.textContent = currentUser.isAnonymous ? t('status_guestSaved') : t('status_synced');
  }
  await persistState();
}

// Each account gets its own local storage key.
// This prevents signed-in users and guests from sharing data.
let activeStateKey = 'guest:local';

// --- Firebase config -------------------------------------------------
// The app picks its Firebase project by itself, based on the site's address:
//   - sabrinablais.github.io/CTv2/          -> OFFICIAL project (real users)
//   - sabrinablais.github.io/CTv2-dev/      -> TEST project (cegep-tracker-dev)
//   - localhost / 127.0.0.1 (Live Server)   -> TEST project
// So the SAME files can be pushed to both repos without changing anything.
const IS_STAGING =
  location.hostname === 'localhost' ||
  location.hostname === '127.0.0.1' ||
  location.pathname.toLowerCase().startsWith('/ctv2-dev'); // case-insensitive: /CTv2-dev, /ctv2-dev…

// OFFICIAL project: do not change.
const firebaseConfigProd = {
  apiKey: 'AIzaSyBNewv0WH02w8-Dtv52NQ10oW9baTiOo-k',
  authDomain: 'cegep-tracker.firebaseapp.com',
  projectId: 'cegep-tracker',
  storageBucket: 'cegep-tracker.firebasestorage.app',
  messagingSenderId: '599905927249',
  appId: '1:599905927249:web:4fc302ca700c5285ce3870'
};

// TEST project (cegep-tracker-dev): only used on CTv2-dev and localhost.
const firebaseConfigStaging = {
  apiKey: 'AIzaSyBsmqFe-7K7KgtPfD3lno5TEZtnPXMXoOA',
  authDomain: 'cegep-tracker-dev.firebaseapp.com',
  projectId: 'cegep-tracker-dev',
  storageBucket: 'cegep-tracker-dev.firebasestorage.app',
  messagingSenderId: '511504635926',
  appId: '1:511504635926:web:daa35457b988e66469fd37'
};

const firebaseConfig = IS_STAGING ? firebaseConfigStaging : firebaseConfigProd;

if (IS_STAGING) {
  const banner = document.createElement('div');
  banner.textContent = `TEST ENVIRONMENT · ENVIRONNEMENT DE TEST (${firebaseConfig.projectId})`;
  banner.setAttribute('role', 'status');
  banner.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:99999;padding:6px 12px;padding-bottom:calc(6px + env(safe-area-inset-bottom,0px));background:#da7101;color:#fff;font:700 13px/1.3 system-ui,sans-serif;text-align:center;pointer-events:none;';
  document.body.appendChild(banner);
}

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
// SAFETY FLAG: true only once the cloud state of the CURRENT signed-in account has been
// read and applied (or the account is confirmed brand new). While it is false, nothing may be
// saved or pushed, otherwise the empty default state in memory can overwrite the real cloud data.
let stateReady = false;

const COLOR_OPTIONS = ['#01696f', '#437a22', '#a12c7b', '#da7101', '#006494', '#7a39bb', '#d7263d', '#eab308', '#d6336c', '#3f37c9', '#8a5a2b', '#52606d'];
function setProjectColorValue(hex) {
  if (!els.projectColor) return;
  els.projectColor.value = COLOR_OPTIONS.includes(hex) ? hex : COLOR_OPTIONS[0];
  if (els.projectColorTriggerDot) els.projectColorTriggerDot.style.background = els.projectColor.value;
  if (els.projectColorTriggerLabel) {
    const option = els.projectColorMenu?.querySelector(`[data-color="${els.projectColor.value}"]`);
    els.projectColorTriggerLabel.textContent = option?.querySelector('.color-option-label')?.textContent ?? '';
  }
  els.projectColorMenu?.querySelectorAll('.color-option').forEach((option) => {
    option.setAttribute('aria-selected', option.dataset.color === els.projectColor.value ? 'true' : 'false');
  });
}
function openColorMenu() {
  if (!els.projectColorMenu) return;
  els.projectColorMenu.hidden = false;
  els.projectColorTrigger?.setAttribute('aria-expanded', 'true');
}
function closeColorMenu() {
  if (!els.projectColorMenu) return;
  els.projectColorMenu.hidden = true;
  els.projectColorTrigger?.setAttribute('aria-expanded', 'false');
}
function createDefaultProject(name, color, category) {
  return { id: crypto.randomUUID(), name, color, category: PROJECT_CATEGORIES.includes(category) ? category : 'ecole', tasks: [] };
}
const PROJECT_CATEGORIES = ['ecole', 'parascolaire', 'personnel'];
const DEFAULT_SPHERE_GOALS = { ecole: 300, parascolaire: 150, personnel: 120 };

// --- Life-sphere routing -----------------------------------------------
// The app stays a single page/shell; only the hash changes (#/ecole,
// #/parascolaire, #/personnel) and the existing dashboard sections
// (projects, stats, streaks, goal, tasks, deadlines, history, weekly chart)
// re-render filtered to that sphere's projects/sessions. currentRoute is the
// single source of truth read by t() and every render*() function below.
const ROUTES = ['dashboard', ...PROJECT_CATEGORIES, 'analytics'];
// 'dashboard' and 'analytics' both look at every sphere; the three spheres filter.
function isAllSpheres(route) { return route === 'dashboard' || route === 'analytics'; }

function routeFromHash() {
  const hash = (window.location.hash || '').replace(/^#\/?/, '').trim().toLowerCase();
  return ROUTES.includes(hash) ? hash : 'dashboard';
}

let currentRoute = routeFromHash();

function sphereProjects(sphere) {
  if (isAllSpheres(sphere)) return state.projects;
  return state.projects.filter((project) => (project.category || 'ecole') === sphere);
}
function sphereProjectIdSet(sphere) { return new Set(sphereProjects(sphere).map((project) => project.id)); }
function sphereSessions(sphere) {
  if (isAllSpheres(sphere)) return state.sessions;
  const ids = sphereProjectIdSet(sphere);
  return state.sessions.filter((session) => ids.has(session.projectId));
}
function currentSphereProjects() { return sphereProjects(currentRoute); }
function currentSphereSessions() { return sphereSessions(currentRoute); }

function getGoalTarget(sphere) {
  if (isAllSpheres(sphere)) return clampNumber(Number(state.settings.weeklyGoalMinutes), 30, 5000, 300);
  const fallback = DEFAULT_SPHERE_GOALS[sphere] || 300;
  return clampNumber(Number(state.settings.sphereGoals && state.settings.sphereGoals[sphere]), 30, 5000, fallback);
}
function setGoalTarget(sphere, minutes) {
  const clamped = clampNumber(Number(minutes), 30, 5000, getGoalTarget(sphere));
  if (isAllSpheres(sphere)) { state.settings.weeklyGoalMinutes = clamped; return; }
  state.settings.sphereGoals = state.settings.sphereGoals || { ...DEFAULT_SPHERE_GOALS };
  state.settings.sphereGoals[sphere] = clamped;
}

function renderSphereNav() {
  if (!els.sphereNav) return;
  els.sphereNav.innerHTML = ROUTES.map((route) => {
    const label = route === 'dashboard' ? t('nav_dashboard') : route === 'analytics' ? t('nav_analytics') : t(`category_${route}`);
    return `<button type="button" class="sphere-pill ${route === currentRoute ? 'active' : ''}" data-route="${route}" aria-current="${route === currentRoute ? 'page' : 'false'}">${label}</button>`;
  }).join('');
  els.sphereNav.querySelectorAll('[data-route]').forEach((button) => button.addEventListener('click', () => navigateTo(button.dataset.route)));
}

function applyRoute(route) {
  currentRoute = ROUTES.includes(route) ? route : 'dashboard';
  document.body.dataset.sphere = currentRoute;
  if (els.projectCategory && !isAllSpheres(currentRoute)) els.projectCategory.value = currentRoute;
  if (els.sidebar) els.sidebar.classList.remove('open');
  renderSphereNav();
  applyStaticTranslations();
  renderAll();
}

function navigateTo(route) {
  const target = `#/${ROUTES.includes(route) ? route : 'dashboard'}`;
  if (window.location.hash === target) applyRoute(routeFromHash());
  else window.location.hash = target;
}

window.addEventListener('hashchange', () => applyRoute(routeFromHash()));

function createDefaultState() {
  return {
    projects: [
      createDefaultProject('Biology', '#01696f', 'ecole'),
      createDefaultProject('Chemistry', '#437a22', 'ecole'),
      createDefaultProject('English', '#a12c7b', 'ecole')
    ],
    sessions: [],
    settings: {
      focusMinutes: 25,
      breakMinutes: 5,
      theme: 'dark',
      soundEnabled: true,
      schemaVersion: 3,
      weeklyGoalMinutes: 300,
      sphereGoals: { ...DEFAULT_SPHERE_GOALS },
      pausePeriods: [], // "Pause my progress": [{ start, end }] dates only (see sanitizePausePeriods)
      lastBackupAt: null,
      activeTab: 'timer',
      language: getInitialLanguage()
    },
    timer: {
      activeProjectId: null,
      isBreak: false,
      isRunning: false,
      remainingSeconds: 1500,
      startedAt: null,
      expectedEndAt: null,
      creditedMinutes: 0,
      startedInPause: false // Pause my progress: this focus session began while a pause was on
    }
  };
}

const state = createDefaultState();
let dbPromise = null;
let intervalId = null;
let audioContext = null;
// Project shown in the sidebar/task board while a timer session is in progress,
// when it differs from the timer's project (UI-only, not persisted).
let viewedProjectId = null;
// Which tasks currently have their sub-task list expanded (UI-only, not persisted).
const expandedTaskIds = new Set();

const els = {
  sphereNav: document.getElementById('sphereNav'), analyticsBody: document.getElementById('analyticsBody'), analyticsScope: document.getElementById('analyticsScope'),
  sidebar: document.getElementById('sidebar'), sidebarToggle: document.getElementById('sidebarToggle'), themeToggle: document.getElementById('themeToggle'), themeIcon: document.getElementById('themeIcon'),
  projectList: document.getElementById('projectList'), projectForm: document.getElementById('projectForm'), projectName: document.getElementById('projectName'), projectColor: document.getElementById('projectColor'), projectColorSelect: document.getElementById('projectColorSelect'), projectColorTrigger: document.getElementById('projectColorTrigger'), projectColorTriggerDot: document.getElementById('projectColorTriggerDot'), projectColorTriggerLabel: document.getElementById('projectColorTriggerLabel'), projectColorMenu: document.getElementById('projectColorMenu'), projectCategory: document.getElementById('projectCategory'),
  exportBtn: document.getElementById('exportBtn'), importInput: document.getElementById('importInput'), resetDataBtn: document.getElementById('resetDataBtn'),
  activeProjectTitle: document.getElementById('activeProjectTitle'), modeChip: document.getElementById('modeChip'), timeDisplay: document.getElementById('timeDisplay'), timerMessage: document.getElementById('timerMessage'), timerRing: document.getElementById('timerRing'),
  focusModeBtn: document.getElementById('focusModeBtn'), focusExitBtn: document.getElementById('focusExitBtn'), focusOverlay: document.getElementById('focusOverlay'), focusProjectTitle: document.getElementById('focusProjectTitle'), focusTimeDisplay: document.getElementById('focusTimeDisplay'), focusMessage: document.getElementById('focusMessage'), focusStartPauseBtn: document.getElementById('focusStartPauseBtn'), focusResetBtn: document.getElementById('focusResetBtn'), focusTimerRing: document.getElementById('focusTimerRing'),
  startPauseBtn: document.getElementById('startPauseBtn'), resetBtn: document.getElementById('resetBtn'), timerSwitch: document.getElementById('timerSwitch'), switchTimerProjectBtn: document.getElementById('switchTimerProjectBtn'), skipBtn: document.getElementById('skipBtn'), presetList: document.getElementById('presetList'),
  focusMinutesInput: document.getElementById('focusMinutesInput'), breakMinutesInput: document.getElementById('breakMinutesInput'), customTimerForm: document.getElementById('customTimerForm'),
  todayMinutes: document.getElementById('todayMinutes'), todaySessions: document.getElementById('todaySessions'), activeProjectMinutes: document.getElementById('activeProjectMinutes'), breakLength: document.getElementById('breakLength'), breakdownList: document.getElementById('breakdownList'),
  currentStreak: document.getElementById('currentStreak'), bestStreak: document.getElementById('bestStreak'), activeDays30: document.getElementById('activeDays30'), heatmap: document.getElementById('heatmap'),
  goalForm: document.getElementById('goalForm'), goalMinutesInput: document.getElementById('goalMinutesInput'), goalRing: document.getElementById('goalRing'), goalProgressPercent: document.getElementById('goalProgressPercent'), goalProgressLabel: document.getElementById('goalProgressLabel'), goalRemaining: document.getElementById('goalRemaining'), goalMessage: document.getElementById('goalMessage'),
  pauseStartDialog: document.getElementById('pauseStartDialog'), // warning when a session starts during the pause
  pauseOpenBtn: document.getElementById('pauseOpenBtn'), pauseOpenLabel: document.getElementById('pauseOpenLabel'), pauseDialog: document.getElementById('pauseDialog'), pauseStatus: document.getElementById('pauseStatus'), pauseDetail: document.getElementById('pauseDetail'), pauseToggleBtn: document.getElementById('pauseToggleBtn'), // Pause my progress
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
  backToSignInBtn: document.getElementById('backToSignInBtn'),  guestUpgrade: document.getElementById('guestUpgrade'), upgradeGoogleBtn: document.getElementById('upgradeGoogleBtn'), upgradeEmailForm: document.getElementById('upgradeEmailForm'), upgradeEmailInput: document.getElementById('upgradeEmailInput'), upgradePasswordInput: document.getElementById('upgradePasswordInput'), upgradeEmailBtn: document.getElementById('upgradeEmailBtn'),
  langToggleBtn: document.getElementById('langToggleBtn'), langToggleBtnAuth: document.getElementById('langToggleBtnAuth'),
  langToggleBtnGate: document.getElementById('langToggleBtnGate'),
  consentRow: document.getElementById('consentRow'), consentCheckbox: document.getElementById('consentCheckbox'), analyticsCheckbox: document.getElementById('analyticsCheckbox'),
  privacyAnalyticsToggle: document.getElementById('privacyAnalyticsToggle'),
  consentGate: document.getElementById('consentGate'), gateConsentCheckbox: document.getElementById('gateConsentCheckbox'), gateAnalyticsCheckbox: document.getElementById('gateAnalyticsCheckbox'),
  gateAcceptBtn: document.getElementById('gateAcceptBtn'), gateDeclineBtn: document.getElementById('gateDeclineBtn')
  };

// If index.html is out of sync with this app.js, the auth gate can silently
// fail to switch screens with no console error. Make that impossible to miss.
if (!els.authScreen || !els.appShell) {
  const missing = [!els.authScreen && '#authScreen', !els.appShell && '#appShell'].filter(Boolean).join(' and ');
  console.error(`Cégep Tracker: ${missing} not found in index.html, the login screen can never switch to the dashboard. Make sure index.html matches the latest version of this file.`);
  const banner = document.createElement('div');
  banner.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#a12c7b;color:#fff;display:flex;align-items:center;justify-content:center;padding:2rem;text-align:center;font-family:sans-serif;font-size:1.1rem;';
  banner.textContent = `Configuration error: ${missing} missing from index.html. This index.html is out of date. Replace it with the latest version.`;
  document.body.appendChild(banner);
}

init();

// --- Terms of Use / Privacy Policy consent ---------------------------
// TERMS_VERSION must match VERSION in assets/legal.js. Change BOTH whenever the
// legal text changes in a way people must accept again: everybody then sees the
// acceptance screen once more at their next sign-in.
const TERMS_VERSION = '2026-10-01';
const GA_MEASUREMENT_ID = 'G-TVRSCRZNWW';
const CONSENT_KEY_PREFIX = 'ct_consent:';          // + uid -> copy of the person's consent (this device)
const PENDING_CONSENT_KEY = 'ct_consent_pending';  // box ticked on the login screen, before the uid exists
const PENDING_CONSENT_TTL_MS = 10 * 60 * 1000;
let pendingAuthMessage = '';
// The acceptance screen only appears after the person actively signs in / creates an account /
// continues as guest. When the app simply reopens with a saved session, nothing interrupts them.
const SIGN_IN_INTENT_TTL_MS = 10 * 60 * 1000;
let signInIntentAt = 0;
function markSignInIntent() { signInIntentAt = Date.now(); }
function takeSignInIntent() {
  const active = signInIntentAt > 0 && (Date.now() - signInIntentAt) <= SIGN_IN_INTENT_TTL_MS;
  signInIntentAt = 0;
  return active;
}
let consentGateResolve = null;
let analyticsLoaded = false;

function readJsonStorage(key) { try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : null; } catch (e) { return null; } }
function writeJsonStorage(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage unavailable */ } }
function removeStorage(key) { try { localStorage.removeItem(key); } catch (e) { /* ignore */ } }
function isConsentCurrent(consent) { return Boolean(consent && consent.termsVersion === TERMS_VERSION); }

function buildConsent(analytics, method) {
  return {
    termsVersion: TERMS_VERSION,
    acceptedAtClient: new Date().toISOString(),
    language: state.settings.language || 'fr',
    analytics: Boolean(analytics),
    method: method || 'gate'
  };
}

// Called when someone presses Google / Create account / Continue as guest with the box ticked.
function markPendingConsentIfChecked(method) {
  if (!els.consentCheckbox || !els.consentCheckbox.checked) return;
  writeJsonStorage(PENDING_CONSENT_KEY, buildConsent(els.analyticsCheckbox && els.analyticsCheckbox.checked, method));
}

function takePendingConsent() {
  const pending = readJsonStorage(PENDING_CONSENT_KEY);
  removeStorage(PENDING_CONSENT_KEY);
  if (!isConsentCurrent(pending)) return null;
  const age = Date.now() - Date.parse(pending.acceptedAtClient);
  return age >= 0 && age <= PENDING_CONSENT_TTL_MS ? pending : null;
}

// Create account needs the box ticked. (Google / guest / sign-in fall back to the acceptance screen.)
function requireTermsCheckbox() {
  if (els.consentCheckbox && els.consentCheckbox.checked) return true;
  if (els.authStatus) els.authStatus.textContent = t('consent_required');
  if (els.consentRow) els.consentRow.classList.add('consent-error');
  if (els.consentCheckbox) els.consentCheckbox.focus();
  return false;
}

async function loadStoredConsent(user) {
  const cached = readJsonStorage(CONSENT_KEY_PREFIX + user.uid);
  if (user.isAnonymous) return cached; // guests never touch Firestore
  try {
    const snap = await firestore.collection('userConsents').doc(user.uid).get();
    if (!snap.exists) return null;
    const data = snap.data() || {};
    const record = {
      termsVersion: data.termsVersion,
      acceptedAtClient: data.acceptedAtClient || null,
      language: data.language || null,
      analytics: Boolean(data.analytics),
      method: data.method || null
    };
    writeJsonStorage(CONSENT_KEY_PREFIX + user.uid, record);
    return record;
  } catch (error) {
    console.error('Could not read the consent record, using the local copy if any:', error);
    return cached;
  }
}

function saveConsent(user, consent) {
  const record = {
    termsVersion: consent.termsVersion,
    acceptedAtClient: consent.acceptedAtClient || new Date().toISOString(),
    language: consent.language || state.settings.language || 'fr',
    analytics: Boolean(consent.analytics),
    method: consent.method || 'gate'
  };
  writeJsonStorage(CONSENT_KEY_PREFIX + user.uid, record);
  if (user.isAnonymous) return; // guests: device only
  // Not awaited on purpose: an offline write must never block the app from opening.
  firestore.collection('userConsents').doc(user.uid)
    .set({ ...record, acceptedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true })
    .catch((error) => console.error('Could not save the consent record:', error));
}

// After a guest links Google/email the uid stays the same: move the guest's acceptance to Firestore.
function recordConsentAfterLink() {
  const user = auth.currentUser;
  if (!user || user.isAnonymous) return;
  const stored = readJsonStorage(CONSENT_KEY_PREFIX + user.uid);
  if (isConsentCurrent(stored)) saveConsent(user, stored);
}

function loadAnalytics() {
  if (IS_STAGING) return; // never send test visits to Google Analytics
  if (analyticsLoaded) return;
  analyticsLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

function applyAnalyticsPreference(enabled) {
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = !enabled; // GA's official opt-out switch
  if (enabled) loadAnalytics();
}

function syncPrivacyControls(consent) {
  if (els.privacyAnalyticsToggle) els.privacyAnalyticsToggle.checked = Boolean(consent && consent.analytics);
}

function askConsentGate() {
  return new Promise((resolve) => {
    if (!els.consentGate) { resolve({ accepted: true, analytics: false }); return; }
    consentGateResolve = resolve;
    els.gateConsentCheckbox.checked = false;
    els.gateAnalyticsCheckbox.checked = false;
    els.gateAcceptBtn.disabled = true;
    els.consentGate.hidden = false;
    els.gateConsentCheckbox.focus();
    const finish = (result) => {
      els.consentGate.hidden = true;
      consentGateResolve = null;
      resolve(result);
    };
    els.gateConsentCheckbox.onchange = () => { els.gateAcceptBtn.disabled = !els.gateConsentCheckbox.checked; };
    els.gateAcceptBtn.onclick = () => { if (els.gateConsentCheckbox.checked) finish({ accepted: true, analytics: els.gateAnalyticsCheckbox.checked }); };
    els.gateDeclineBtn.onclick = () => finish({ accepted: false });
  });
}

// Another sign-in/sign-out happened while the acceptance screen was open: close it quietly.
function abandonConsentGate() {
  if (els.consentGate) els.consentGate.hidden = true;
  if (consentGateResolve) { const resolve = consentGateResolve; consentGateResolve = null; resolve({ accepted: false, abandoned: true }); }
}

async function declineConsent(user) {
  // A brand-new account that never accepted is removed; an existing account keeps its data.
  const isFresh = user.metadata && user.metadata.creationTime === user.metadata.lastSignInTime;
  pendingAuthMessage = t('consent_declined');
  if (isFresh) { try { await user.delete(); } catch (e) { console.warn('Could not delete the unaccepted account:', e); } }
  try { await auth.signOut(); } catch (e) { /* already signed out */ }
}

// Returns true when the person has accepted the CURRENT terms; otherwise signs them out.
async function ensureConsent(user, generation) {
  let consent = await loadStoredConsent(user);
  if (generation !== authGeneration) return false;
  const pending = takePendingConsent();
  const signedInOnPurpose = takeSignInIntent();
  if (!isConsentCurrent(consent)) {
    if (pending) {
      consent = pending;
      saveConsent(user, consent);
    } else if (!signedInOnPurpose) {
      // App reopened with a saved session: don't pop the acceptance screen up on arrival.
      // It will be shown at the next explicit sign-in if the Terms/Privacy changed.
      applyAnalyticsPreference(Boolean(consent && consent.analytics));
      syncPrivacyControls(consent);
      return true;
    } else {
      const answer = await askConsentGate();
      if (generation !== authGeneration || answer.abandoned) return false;
      if (!answer.accepted) { await declineConsent(user); return false; }
      consent = buildConsent(answer.analytics, 'gate');
      saveConsent(user, consent);
    }
  }
  applyAnalyticsPreference(Boolean(consent.analytics));
  syncPrivacyControls(consent);
  return true;
}

function bindConsentEvents() {
  els.consentCheckbox?.addEventListener('change', () => {
    if (els.consentRow) els.consentRow.classList.remove('consent-error');
    if (els.consentCheckbox.checked && els.authStatus && els.authStatus.textContent === t('consent_required')) els.authStatus.textContent = '';
  });
  els.privacyAnalyticsToggle?.addEventListener('change', () => {
    const user = auth.currentUser;
    if (!user) return;
    const enabled = els.privacyAnalyticsToggle.checked;
    const stored = readJsonStorage(CONSENT_KEY_PREFIX + user.uid);
    if (!isConsentCurrent(stored)) return;
    writeJsonStorage(CONSENT_KEY_PREFIX + user.uid, { ...stored, analytics: enabled });
    applyAnalyticsPreference(enabled);
    if (!user.isAnonymous) {
      firestore.collection('userConsents').doc(user.uid)
        .set({ analytics: enabled, analyticsUpdatedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true })
        .catch((error) => console.error('Could not save the statistics choice:', error));
    }
  });
}

async function init() {
  await hydrateState();

  if (typeof state.settings.soundEnabled !== 'boolean') state.settings.soundEnabled = true;
  if (!Number.isFinite(Number(state.settings.weeklyGoalMinutes))) state.settings.weeklyGoalMinutes = 300;
  if (!state.timer.activeProjectId && state.projects[0]) state.timer.activeProjectId = state.projects[0].id;
  if (!['dark', 'light'].includes(state.settings.theme)) state.settings.theme = 'dark';

  recoverRunningTimer();
  bindEvents();
  applyTheme();
  applyStaticTranslations();
  initTabs();
  renderAll();
  applyRoute(currentRoute);
  startClockLoop();


  if (firebaseConfigIsPlaceholder) {
    els.authStatus.textContent = t('status_configPlaceholder');
    els.signInBtn.disabled = true;
    els.emailSignInBtn.disabled = true;
    els.emailSignUpBtn.disabled = true;
    els.anonBtn.disabled = true;
  }

  startAuthQuotes();
  auth.onAuthStateChanged(handleAuthChange);
  window.addEventListener('online', () => { if (auth.currentUser && !stateReady) handleAuthChange(auth.currentUser); });
  // Multi-device safety: push before the tab is hidden/closed, pull fresh data when it comes back.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushPendingPush();
    else pullRemoteNow();
  });
  window.addEventListener('pagehide', flushPendingPush);
  window.addEventListener('focus', pullRemoteNow);
  window.addEventListener('online', () => { schedulePush(); pullRemoteNow(); });
}

function startAuthQuotes() {
  if (!els.authQuoteText || quoteTimerId) return;
  let index = 0;
  const type = () => {
    const quotes = AUTH_QUOTES_BY_LANG[state.settings.language] || AUTH_QUOTES_BY_LANG.en;
    const text = quotes[index % quotes.length];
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
  stateReady = false; // block every save/push until this account's data is loaded
  stopRemoteListener();
  syncBase = null;
  pushPending = false;

  // Show the correct screen immediately.
  if (els.authScreen) {
    els.authScreen.hidden = Boolean(user);
  }

  // The dashboard is revealed only after the current Terms/Privacy version is accepted (see ensureConsent below).
  if (els.appShell) {
    els.appShell.hidden = true;
  }

  abandonConsentGate();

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
    window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;

    if (els.syncStatus) {
      els.syncStatus.textContent = '';
    }

    if (pendingAuthMessage && els.authStatus) {
      els.authStatus.textContent = pendingAuthMessage;
    }

    return;
  }

  pendingAuthMessage = '';
  window.clearTimeout(quoteTimerId);
  quoteTimerId = null;

  safeRenderAccount();

  // Terms of Use / Privacy Policy: nobody reaches the app without accepting the current version.
  const consentOk = await ensureConsent(user, myGeneration);
  if (myGeneration !== authGeneration || !consentOk) return;
  if (els.appShell) els.appShell.hidden = false;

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

    stateReady = true;
    recoverRunningTimer();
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
        t('status_guestSaved');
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
      t('status_syncing');
  }

  try {
    const [remoteSnap, localSaved, storedBase] = await Promise.all([
      firestore.collection('userStates').doc(user.uid).get(),
      loadState(activeStateKey),
      loadState(SYNC_BASE_PREFIX + user.uid).catch(() => null)
    ]);

    // A newer sign-in/sign-out happened while this was loading — the result
    // belongs to an account that's no longer active, so discard it.
    if (myGeneration !== authGeneration) return;

    if (remoteSnap.exists) {
      const remoteData = remoteSnap.data();
      const remoteCore = coreOf(remoteData);
      const remoteTime = remoteData?.updatedAt ? Date.parse(remoteData.updatedAt) : 0;
      const localTime = localSaved?.updatedAt ? Date.parse(localSaved.updatedAt) : 0;
      const localNewer = Boolean(localSaved) && localTime > remoteTime;

      // Merge (don't pick one side): sessions logged on this device while offline / before the
      // last push AND sessions logged on other devices both survive.
      syncBase = storedBase ? cloneJson(storedBase) : null;
      const merged = localSaved
        ? mergeStates(syncBase, coreOf(localSaved), remoteCore, { preferLocal: localNewer, timerFrom: localNewer ? 'local' : 'remote' })
        : remoteCore;

      suppressNextPush = false; // (old logic skipped the first real change after login)
      stateReady = true;

      replaceState(
        buildSanitizedState(
          merged
        )
      );

      recoverRunningTimer();
      renderAll();

      // The cloud currently holds `remoteCore`; anything different locally still has to be pushed.
      await persistSyncBase(remoteCore);

      await saveState(
        getPersistableState(),
        activeStateKey
      );

      if (!sameValue(coreOf(state), remoteCore)) {
        await pushRemoteState();
      }


    } else {
      // Brand-new account:
      // IMPORTANT — do NOT inherit old browser/guest data.
      stateReady = true;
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

    if (myGeneration === authGeneration) startRemoteListener(user.uid, myGeneration);

    if (els.syncStatus) {
      els.syncStatus.textContent =
        t('status_synced');
    }

  } catch (error) {
    console.error(
      'Cloud sync failed:',
      error
    );

    if (els.syncStatus) {
      els.syncStatus.textContent =
        t('status_syncFailed');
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
  if (els.accountName) els.accountName.textContent = isGuest ? t('account_guestLabel') : (currentUser.displayName || currentUser.email || t('account_signedIn'));
  if (els.accountEmail) els.accountEmail.textContent = isGuest ? '' : (currentUser.email || '');
  if (els.guestUpgrade) els.guestUpgrade.hidden = !isGuest;
}

async function signInWithGoogle() {
  if (els.authStatus) els.authStatus.textContent = t('status_openingGoogle');

  try {
    markSignInIntent();
    await auth.signInWithPopup(googleProvider);
  } catch (error) {
    console.error('Google sign-in failed:', error);
    removeStorage(PENDING_CONSENT_KEY);

    if (els.authStatus) {
      els.authStatus.textContent = friendlyAuthError(error);
    }
  }
}

async function signUpWithEmail(email, password) {
  if (!email || !password) return;
  els.authStatus.textContent = t('status_creatingAccount');
  try {
    markSignInIntent();
    await auth.createUserWithEmailAndPassword(
  email.trim().toLowerCase(),
  password
);
    els.authStatus.textContent = '';
  } catch (error) {
    console.error('Email sign-up failed:', error);
    removeStorage(PENDING_CONSENT_KEY);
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
      t('status_signingIn');
  }

  try {
    markSignInIntent();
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
  els.authStatus.textContent = t('status_continuingGuest');
  try {
    markSignInIntent();
    await auth.signInAnonymously();
    els.authStatus.textContent = '';
  } catch (error) {
    console.error('Anonymous sign-in failed:', error);
    removeStorage(PENDING_CONSENT_KEY);
    els.authStatus.textContent = t('status_couldNotStartGuest');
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
      t('status_openingGoogle');
  }

  try {
    await currentUser.linkWithPopup(
      googleProvider
    );
    recordConsentAfterLink();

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
    recordConsentAfterLink();
  } catch (error) {
    console.error('Linking email account failed:', error);
    if (error.code === 'auth/credential-already-in-use' || error.code === 'auth/email-already-in-use') {
      els.syncStatus.textContent = t('status_emailExistsSwitch');
    } else {
      els.syncStatus.textContent = friendlyAuthError(error);
    }
  }
}

function friendlyAuthError(error) {
  const map = {
    'auth/email-already-in-use': t('err_emailInUse'),
    'auth/invalid-email': t('err_invalidEmail'),
    'auth/weak-password': t('err_weakPassword'),
    'auth/wrong-password': t('err_wrongPassword'),
    'auth/user-not-found': t('err_userNotFound'),
    'auth/invalid-credential': t('err_invalidCredential'),
    'auth/too-many-requests': t('err_tooManyRequests'),
    'auth/network-request-failed': t('err_networkFailed'),
    'auth/popup-closed-by-user': t('err_popupClosed'),
    'auth/popup-blocked': t('err_popupBlocked'),
    'auth/account-exists-with-different-credential': t('err_accountExistsDifferentCred')
  };

  return (
    map[error.code] ||
    t('err_generic')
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
      t('status_sendingReset');
  }

  try {
    await auth.sendPasswordResetEmail(
      cleanEmail
    );

    if (els.authStatus) {
      els.authStatus.textContent =
        t('status_resetSent');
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

// Safety net: once per day (per device), copy the cloud document that is about to be
// overwritten into userStates/{uid}/backups/{YYYY-MM-DD}. Needs the Firestore rule shown in the notes.
async function backupRemoteOncePerDay(uid) {
  const today = new Date().toISOString().slice(0, 10);
  const key = 'ct_lastBackup:' + uid;
  try {
    if (localStorage.getItem(key) === today) return;
    const ref = firestore.collection('userStates').doc(uid);
    const snap = await ref.get();
    if (snap.exists) await ref.collection('backups').doc(today).set(snap.data());
    localStorage.setItem(key, today);
  } catch (error) {
    console.warn('Daily cloud backup skipped:', error);
  }
}

// =====================================================================
// MULTI-DEVICE SYNC (3-way merge)
// ---------------------------------------------------------------------
// Old behaviour: every push did a blind set() of this device's whole in-memory
// state, so a device that had been open for hours (stale) wiped out sessions
// logged on another device.
// New behaviour: before writing, we read the cloud copy inside a Firestore
// transaction and MERGE it with local changes, using `syncBase` (the last cloud
// state this device saw) to tell "added/changed/deleted here" apart from
// "added/changed/deleted elsewhere". We also pull remote changes live
// (onSnapshot), when the tab regains focus, and when the network comes back.
// =====================================================================
const SYNC_BASE_PREFIX = 'syncBase:';
const LOCAL_ONLY_SETTINGS = ['activeTab', 'language']; // per-device UI choices, never overwritten by the cloud
let syncBase = null;          // last cloud state this device has seen (core fields only)
let syncEpoch = 0;            // bumped whenever syncBase is replaced by an incoming remote state
let syncChain = Promise.resolve();
let pushPending = false;
let remoteUnsubscribe = null;
let lastPullAt = 0;

function cloneJson(value) { return value === undefined ? undefined : JSON.parse(JSON.stringify(value)); }
function stableStringify(value) {
  if (value === null || typeof value !== 'object') return JSON.stringify(value);
  if (Array.isArray(value)) return '[' + value.map(stableStringify).join(',') + ']';
  return '{' + Object.keys(value).filter((k) => value[k] !== undefined).sort().map((k) => JSON.stringify(k) + ':' + stableStringify(value[k])).join(',') + '}';
}
function sameValue(a, b) { return stableStringify(a) === stableStringify(b); }
function coreOf(source) {
  return cloneJson({ projects: source.projects, sessions: source.sessions, settings: source.settings, timer: source.timer });
}

// Field-by-field merge of two versions of the same plain object.
// With a base: a field changed on only one side takes that side's value; changed on both -> this device wins.
// Without a base we cannot tell who changed what, so `preferLocal` decides.
function mergeFields(base, local, remote, preferLocal, skipKeys = []) {
  const out = {};
  const keys = new Set([...Object.keys(remote || {}), ...Object.keys(local || {})]);
  keys.forEach((key) => {
    if (skipKeys.includes(key)) return;
    const l = local ? local[key] : undefined;
    const r = remote ? remote[key] : undefined;
    const b = base ? base[key] : undefined;
    let value;
    if (sameValue(l, r)) value = l;
    else if (base) value = sameValue(l, b) ? r : l;
    else value = preferLocal ? l : r;
    if (value !== undefined) out[key] = cloneJson(value);
  });
  return out;
}

// Merge two lists of {id,...} items. Items added on either side are kept; items
// deleted on either side (present in base, absent on that side) stay deleted.
function mergeCollection(baseArr, localArr, remoteArr, mergeItem, preferLocal) {
  const hasBase = Array.isArray(baseArr);
  const index = (arr) => new Map((Array.isArray(arr) ? arr : []).map((item) => [item.id, item]));
  const b = index(baseArr), l = index(localArr), r = index(remoteArr);
  const order = [...r.keys(), ...l.keys()];
  const seen = new Set();
  const out = [];
  order.forEach((id) => {
    if (seen.has(id)) return;
    seen.add(id);
    const bi = b.get(id), li = l.get(id), ri = r.get(id);
    if (li && ri) out.push(mergeItem(bi, li, ri, preferLocal));
    else if (li) { if (!(hasBase && bi)) out.push(cloneJson(li)); }  // deleted remotely if it was in base
    else if (ri) { if (!(hasBase && bi)) out.push(cloneJson(ri)); }  // deleted locally if it was in base
  });
  return out;
}

function mergeSubtask(b, l, r, p) { return mergeFields(b, l, r, p); }
function mergeTask(b, l, r, p) {
  const out = mergeFields(b, l, r, p, ['subtasks']);
  out.subtasks = mergeCollection(b && b.subtasks, l.subtasks, r.subtasks, mergeSubtask, p);
  return out;
}
function mergeProject(b, l, r, p) {
  const out = mergeFields(b, l, r, p, ['tasks']);
  out.tasks = mergeCollection(b && b.tasks, l.tasks, r.tasks, mergeTask, p);
  return out;
}

function mergeStates(base, local, remote, opts = {}) {
  const p = opts.preferLocal !== false;
  const projects = mergeCollection(base && base.projects, local.projects, remote.projects, mergeProject, p);
  const projectIds = new Set(projects.map((project) => project.id));
  // Sessions are append-only records: union by id. Drop those of projects deleted anywhere (mirrors project deletion).
  const sessions = mergeCollection(base && base.sessions, local.sessions, remote.sessions, (b, l, r, pp) => mergeFields(b, l, r, pp), p)
    .filter((session) => !session.projectId || projectIds.has(session.projectId));

  const ls = local.settings || {}, rs = remote.settings || {}, bs = base ? base.settings : null;
  const settings = mergeFields(bs, ls, rs, p, ['sphereGoals']);
  settings.sphereGoals = mergeFields(bs && bs.sphereGoals, ls.sphereGoals, rs.sphereGoals, p);
  LOCAL_ONLY_SETTINGS.forEach((key) => { if (ls[key] !== undefined) settings[key] = ls[key]; });

  const timer = cloneJson(opts.timerFrom === 'remote' ? remote.timer : local.timer) || cloneJson(local.timer || remote.timer);
  return { projects, sessions, settings, timer };
}

// Put a merged state into memory (keeping this device's own timer) and refresh the UI.
function adoptMergedState(merged) {
  replaceState(buildSanitizedState({ ...merged, timer: cloneJson(state.timer) }));
  applyTheme();
  const active = document.activeElement;
  const typingInList = active && active.matches && active.matches('input, textarea, select') && els.taskList && els.taskList.contains(active);
  if (typingInList) window.setTimeout(renderAll, 2000); // don't steal focus while someone is typing a sub-task
  else renderAll();
}

async function persistSyncBase(core) {
  syncBase = cloneJson(core);
  if (!currentUser || currentUser.isAnonymous) return;
  try { await saveState(syncBase, SYNC_BASE_PREFIX + currentUser.uid); }
  catch (error) { console.warn('Could not store sync base locally:', error); }
}

function pushRemoteState() {
  syncChain = syncChain.then(doPushRemoteState).catch((error) => console.error('Cloud push failed:', error));
  return syncChain;
}

async function doPushRemoteState() {
  pushPending = false;
  // Guests never write to Firestore.
  if (!currentUser || currentUser.isAnonymous) return;
  if (!stateReady) return; // cloud data not loaded yet: never overwrite it
  if (suppressNextPush) { suppressNextPush = false; return; }

  const generation = authGeneration;
  const epochAtStart = syncEpoch;
  const ref = firestore.collection('userStates').doc(currentUser.uid);

  try {
    await backupRemoteOncePerDay(currentUser.uid);
    if (generation !== authGeneration) return;

    const snapshot = coreOf(state);
    let merged = snapshot;
    await firestore.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      merged = snap.exists
        ? mergeStates(syncBase, snapshot, coreOf(snap.data()), { preferLocal: true, timerFrom: 'local' })
        : snapshot;
      tx.set(ref, { ...merged, updatedAt: new Date().toISOString() });
    });
    if (generation !== authGeneration) return;

    // Bring what other devices added into this device, without losing edits made while we were saving.
    const nowLocal = coreOf(state);
    const next = mergeStates(snapshot, nowLocal, merged, { preferLocal: true, timerFrom: 'local' });
    if (epochAtStart === syncEpoch) syncBase = cloneJson(merged);
    if (!sameValue(next, nowLocal)) {
      adoptMergedState(next);
      await saveState(getPersistableState(), activeStateKey);
    }
    await persistSyncBase(epochAtStart === syncEpoch ? merged : syncBase);
    if (!sameValue(next, merged)) schedulePush(); // local edits made during the save still need to go out

    if (els.syncStatus) els.syncStatus.textContent = t('status_synced');
  } catch (error) {
    console.error('Cloud push failed:', error);
    if (els.syncStatus) els.syncStatus.textContent = t('status_syncFailed');
  }
}

// Debounce cloud writes so rapid local changes (e.g. the timer ticking) don't
// trigger a Firestore write every second.
function schedulePush() {
  if (!currentUser || !stateReady || currentUser.isAnonymous) return;
  pushPending = true;
  window.clearTimeout(pushTimeoutId);
  pushTimeoutId = window.setTimeout(pushRemoteState, 1500);
}

// Send pending changes right now (tab hidden / page closing) instead of waiting for the debounce.
function flushPendingPush() {
  if (!pushPending) return;
  window.clearTimeout(pushTimeoutId);
  pushRemoteState();
}

// A newer cloud copy arrived (live listener, tab refocus, back online): merge it into this device.
function applyIncomingRemote(remoteData) {
  if (!currentUser || currentUser.isAnonymous || !stateReady) return;
  const remote = coreOf(remoteData);
  const local = coreOf(state);
  const merged = mergeStates(syncBase, local, remote, { preferLocal: true, timerFrom: 'local' });
  syncEpoch += 1;
  syncBase = cloneJson(remote); // the cloud now holds `remote`; local-only changes are pushed below
  if (!sameValue(merged, local)) {
    adoptMergedState(merged);
    saveState(getPersistableState(), activeStateKey).catch((error) => console.warn('Local save failed:', error));
  }
  persistSyncBase(remote);
  if (!sameValue(merged, remote)) schedulePush();
}

async function pullRemoteNow() {
  if (!currentUser || currentUser.isAnonymous || !stateReady) return;
  if (Date.now() - lastPullAt < 3000) return;
  lastPullAt = Date.now();
  const generation = authGeneration;
  try {
    const snap = await firestore.collection('userStates').doc(currentUser.uid).get({ source: 'server' });
    if (generation !== authGeneration || !snap.exists) return;
    applyIncomingRemote(snap.data());
  } catch (error) {
    console.warn('Could not refresh from cloud (offline?):', error);
  }
}

function stopRemoteListener() {
  if (remoteUnsubscribe) { try { remoteUnsubscribe(); } catch (e) { /* ignore */ } }
  remoteUnsubscribe = null;
}

function startRemoteListener(uid, generation) {
  stopRemoteListener();
  remoteUnsubscribe = firestore.collection('userStates').doc(uid).onSnapshot(
    (snap) => {
      if (generation !== authGeneration || !snap.exists) return;
      if (snap.metadata.hasPendingWrites || snap.metadata.fromCache) return;
      applyIncomingRemote(snap.data());
    },
    (error) => console.warn('Live sync listener error:', error)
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
  els.langToggleBtn?.addEventListener('click', () => setLanguage(state.settings.language === 'fr' ? 'en' : 'fr'));
  els.langToggleBtnAuth?.addEventListener('click', () => setLanguage(state.settings.language === 'fr' ? 'en' : 'fr'));
  els.signInBtn?.addEventListener('click', () => { markPendingConsentIfChecked('google'); signInWithGoogle(); });
  els.signOutBtn?.addEventListener('click', signOutUser);
  els.anonBtn?.addEventListener('click', () => { markPendingConsentIfChecked('guest'); continueAsGuest(); });
  els.langToggleBtnGate?.addEventListener('click', () => setLanguage(state.settings.language === 'fr' ? 'en' : 'fr'));
  bindConsentEvents();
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
        ? t('auth_showPassword')
        : t('auth_hidePassword')
    );

    els.passwordToggle.setAttribute(
      'title',
      showing
        ? t('auth_showPassword')
        : t('auth_hidePassword')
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
    if (!requireTermsCheckbox()) return;
    markPendingConsentIfChecked('signup-email');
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
    const project = createDefaultProject(name, els.projectColor.value, els.projectCategory.value);
    state.projects.unshift(project);
    // During a session, a new project is only shown; the timer keeps its subject.
    if (isSessionInProgress()) viewedProjectId = project.id;
    else state.timer.activeProjectId = project.id;
    els.projectForm.reset();
    setProjectColorValue(COLOR_OPTIONS[0]);
    renderAll();
    await persistState();
  });
  els.projectColorTrigger?.addEventListener('click', () => { if (els.projectColorMenu.hidden) openColorMenu(); else closeColorMenu(); });
  els.projectColorMenu?.querySelectorAll('.color-option').forEach((option) => option.addEventListener('click', () => { setProjectColorValue(option.dataset.color); closeColorMenu(); }));
  document.addEventListener('click', (event) => { if (els.projectColorSelect && !els.projectColorSelect.contains(event.target)) closeColorMenu(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeColorMenu(); });
  setProjectColorValue(COLOR_OPTIONS[0]);
  els.taskForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const activeProject = getViewedProject();
    if (!activeProject) return alert(t('alert_selectOrCreateProject'));
    const title = els.taskTitleInput.value.trim();
    if (!title) return;
    activeProject.tasks.unshift({ id: crypto.randomUUID(), title, completed: false, createdAt: new Date().toISOString(), dueDate: els.taskDueDateInput.value || null, priority: els.taskPriorityInput.value || 'medium', subtasks: [] });
    els.taskForm.reset();
    els.taskPriorityInput.value = 'medium';
    renderAll();
    await persistState();
  });
  els.pauseOpenBtn?.addEventListener('click', openPauseDialog); // topbar "Pause" button -> explanation popup
  els.pauseToggleBtn?.addEventListener('click', togglePause); // Pause my progress / Resume (inside the popup)
  els.goalForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    setGoalTarget(currentRoute, els.goalMinutesInput.value);
    renderGoal();
    await persistState();
  });
  els.startPauseBtn.addEventListener('click', async () => {
    if (!state.timer.isBreak && !getActiveProject()) return alert(t('alert_selectProjectFirst'));
    if (state.timer.isRunning) stopRunningTimer();
    else {
      // Pause my progress: before a NEW focus session (not a resumed one, not a break) on a paused day,
      // warn that it won't count, and offer to resume progress first.
      if (!state.timer.isBreak && !isSessionInProgress() && isDayPaused(new Date())) {
        const choice = await askPausedSessionStart();
        if (choice === 'cancel') return;
        // Ends the pause yesterday so today counts. togglePause updates the state right away (before its
        // first await), so the timer can start now; the persistState() below saves both changes.
        if (choice === 'resume' && getActivePause()) togglePause().catch((error) => console.error('Resume failed:', error));
      }
      // A NEW focus session remembers whether it began during a pause (after "resume", it didn't).
      if (!state.timer.isBreak && !isSessionInProgress()) state.timer.startedInPause = Boolean(getActivePause());
      ensureAudioContext();
      state.timer.isRunning = true;
      state.timer.startedAt = Date.now();
      state.timer.expectedEndAt = Date.now() + state.timer.remainingSeconds * 1000;
    }
    renderTimer();
    await persistState();
  });
  els.resetBtn.addEventListener('click', async () => {
    if (isSessionInProgress()) {
      const partial = Number(state.timer.creditedMinutes) > 0;
      const ok = await confirmAction({ title: t('confirm_resetTitle'), message: t(partial ? 'confirm_resetMessagePartial' : 'confirm_resetMessage'), confirmLabel: t('timer_reset'), danger: true });
      if (!ok) return;
    }
    stopRunningTimer(); state.timer.isBreak = false; state.timer.remainingSeconds = state.settings.focusMinutes * 60; state.timer.startedAt = null; state.timer.expectedEndAt = null;
    resetSessionCredit(); syncViewToTimer();
    renderAll(); await persistState();
  });
  els.switchTimerProjectBtn?.addEventListener('click', () => switchTimerToViewedProject());
  els.focusStartPauseBtn.addEventListener('click', () => els.startPauseBtn.click());
  els.focusResetBtn.addEventListener('click', () => els.resetBtn.click());
  els.focusModeBtn.addEventListener('click', () => enterFocusMode());
  els.focusExitBtn.addEventListener('click', () => exitFocusMode());
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement) els.focusOverlay.classList.remove('active');
  });
  document.addEventListener('webkitfullscreenchange', () => {
    if (!document.webkitFullscreenElement) els.focusOverlay.classList.remove('active');
  });
  els.skipBtn.addEventListener('click', async () => { stopRunningTimer(); state.timer.isBreak = false; state.timer.remainingSeconds = state.settings.focusMinutes * 60; state.timer.startedAt = null; state.timer.expectedEndAt = null; resetSessionCredit(); syncViewToTimer(); renderAll(); await persistState(); });
  els.presetList.addEventListener('click', async (event) => {
    const button = event.target.closest('.preset-card');
    if (!button) return;
    const minutes = Number(button.dataset.minutes);
    if (!(await confirmDurationChange())) return;
    setTimerSettings(minutes, minutes >= 45 ? 10 : 5);
    highlightPreset(minutes);
    await persistState();
  });
  els.customTimerForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const focus = clampNumber(Number(els.focusMinutesInput.value), 5, 180, 25);
    const breakMin = clampNumber(Number(els.breakMinutesInput.value), 1, 60, 5);
    if (!(await confirmDurationChange())) { renderTimer(); return; }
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
      alert(t('data_importSuccess'));
    } catch { alert(t('data_importFail')); }
    finally { els.importInput.value = ''; }
  });
  els.resetDataBtn.addEventListener('click', async () => {
    if (!confirm(t('data_resetConfirm'))) return;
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
    projects: rawProjects.map((project, index) => ({ id: typeof project.id === 'string' ? project.id : crypto.randomUUID(), name: typeof project.name === 'string' && project.name.trim() ? project.name.trim() : `Project ${index + 1}`, color: typeof project.color === 'string' ? project.color : fallback.projects[index % fallback.projects.length].color, category: PROJECT_CATEGORIES.includes(project.category) ? project.category : 'ecole', tasks: Array.isArray(project.tasks) ? project.tasks.map(sanitizeTask).filter(Boolean) : [] })),
    sessions: Array.isArray(parsed.sessions) ? parsed.sessions.map(sanitizeSession).filter(Boolean) : [],
    settings: { ...fallback.settings, ...(parsed.settings || {}) },
    timer: { ...fallback.timer, ...(parsed.timer || {}) }
  };
  if (!next.projects.find((project) => project.id === next.timer.activeProjectId)) next.timer.activeProjectId = next.projects[0]?.id ?? null;
  next.timer.remainingSeconds = Number.isFinite(next.timer.remainingSeconds) && next.timer.remainingSeconds > 0 ? next.timer.remainingSeconds : next.settings.focusMinutes * 60;
  if (typeof next.settings.soundEnabled !== 'boolean') next.settings.soundEnabled = true;
  if (!Number.isFinite(Number(next.settings.weeklyGoalMinutes))) next.settings.weeklyGoalMinutes = 300;
  next.settings.sphereGoals = { ...DEFAULT_SPHERE_GOALS, ...(next.settings.sphereGoals || {}) };
  PROJECT_CATEGORIES.forEach((cat) => { if (!Number.isFinite(Number(next.settings.sphereGoals[cat]))) next.settings.sphereGoals[cat] = DEFAULT_SPHERE_GOALS[cat]; });
  next.settings.pausePeriods = sanitizePausePeriods(next.settings.pausePeriods); // keep start/end dates only
  next.settings.schemaVersion = 3;
  return next;
}

function sanitizeSubtask(subtask) {
  if (!subtask || typeof subtask !== 'object') return null;
  const title = typeof subtask.title === 'string' ? subtask.title.trim() : '';
  if (!title) return null;
  return { id: typeof subtask.id === 'string' ? subtask.id : crypto.randomUUID(), title, completed: Boolean(subtask.completed) };
}

function sanitizeTask(task) {
  if (!task || typeof task !== 'object') return null;
  const title = typeof task.title === 'string' ? task.title.trim() : '';
  if (!title) return null;
  return { id: typeof task.id === 'string' ? task.id : crypto.randomUUID(), title, completed: Boolean(task.completed), ...(task.completed && typeof task.completedAt === 'string' && task.completedAt ? { completedAt: task.completedAt } : {}), createdAt: typeof task.createdAt === 'string' ? task.createdAt : new Date().toISOString(), dueDate: typeof task.dueDate === 'string' && task.dueDate ? task.dueDate : null, priority: ['low', 'medium', 'high'].includes(task.priority) ? task.priority : 'medium', subtasks: Array.isArray(task.subtasks) ? task.subtasks.map(sanitizeSubtask).filter(Boolean) : [] };
}

function sanitizeSession(session) {
  if (!session || typeof session !== 'object' || !Number.isFinite(Number(session.minutes))) return null;
  return { id: typeof session.id === 'string' ? session.id : crypto.randomUUID(), projectId: typeof session.projectId === 'string' ? session.projectId : null, projectName: typeof session.projectName === 'string' ? session.projectName : 'Unknown project', color: typeof session.color === 'string' ? session.color : '#01696f', minutes: Number(session.minutes), completedAt: typeof session.completedAt === 'string' ? session.completedAt : new Date().toISOString(), ...(session.inPause === true ? { inPause: true } : {}) };
}

function setTimerSettings(focusMinutes, breakMinutes) {
  stopRunningTimer();
  state.settings.focusMinutes = focusMinutes; state.settings.breakMinutes = breakMinutes; state.timer.isBreak = false; state.timer.remainingSeconds = focusMinutes * 60; state.timer.startedAt = null; state.timer.expectedEndAt = null;
  resetSessionCredit(); syncViewToTimer();
  els.focusMinutesInput.value = focusMinutes; els.breakMinutesInput.value = breakMinutes; renderAll();
}

function renderAll() {
  renderProjects(); renderTimer(); renderStats(); renderPause(); renderHeatmapAndStreaks(); renderGoal(); renderTasks(); renderDeadlines(); renderSessions(); renderWeeklyChart(); renderAnalytics();
  if (els.soundToggle) els.soundToggle.checked = state.settings.soundEnabled !== false;
}

function renderProjects() {
  const categoryOptions = (selected) => PROJECT_CATEGORIES.map((cat) => `<option value="${cat}" ${cat === selected ? 'selected' : ''}>${t(`category_${cat}`)}</option>`).join('');
  const projectRow = (project) => {
    const total = getProjectTotalMinutes(project.id);
    const taskCount = project.tasks.length;
    const openTasks = project.tasks.filter((task) => !task.completed).length;
    const shownId = getViewedProject()?.id ?? null;
    const timerBadge = viewedProjectId && project.id === state.timer.activeProjectId ? ` <span class="project-timer-badge">⏱ ${t('timer_badge')}</span>` : '';
    return `<div class="project-item ${project.id === shownId ? 'active' : ''}"><button class="project-select" data-project-select="${project.id}" type="button" style="all:unset; cursor:pointer; flex:1; min-width:0;"><span class="project-meta"><span class="project-dot" style="background:${project.color};"></span><span class="project-text"><span class="project-name">${escapeHtml(project.name)}${timerBadge}</span><span class="project-minutes">${t('projects_minutesLogged', { n: total, open: openTasks, total: taskCount })}</span></span></span></button><span class="project-actions"><select class="category-select" data-project-category="${project.id}" aria-label="${t('addProject_categoryLabel')}" title="${t('addProject_categoryLabel')}">${categoryOptions(project.category || 'ecole')}</select><button class="mini-btn" data-project-edit="${project.id}" type="button">${t('projects_edit')}</button><button class="mini-btn" data-project-delete="${project.id}" type="button">${t('projects_delete')}</button></span></div>`;
  };

  if (isAllSpheres(currentRoute)) {
    // Unchanged original dashboard behaviour: every project, grouped by sphere.
    if (!state.projects.length) {
      els.projectList.innerHTML = `<div class="empty-state">${t('projects_empty')}</div>`;
    } else {
      els.projectList.innerHTML = PROJECT_CATEGORIES.map((category) => {
        const projects = state.projects.filter((project) => (project.category || 'ecole') === category);
        const items = projects.map(projectRow).join('') || `<p class="helper-text project-group-empty">${t('projects_groupEmpty')}</p>`;
        return `<div class="project-group"><p class="eyebrow project-group-title">${t(`category_${category}`)}</p>${items}</div>`;
      }).join('');
    }
  } else {
    // Sphere page: only that sphere's projects, flat (no group header needed).
    const projects = currentSphereProjects();
    els.projectList.innerHTML = projects.length
      ? `<div class="project-group">${projects.map(projectRow).join('')}</div>`
      : `<div class="empty-state">${t('projects_empty')}</div>`;
  }

  els.projectList.querySelectorAll('[data-project-select]').forEach((button) => button.addEventListener('click', async () => {
    const id = button.dataset.projectSelect;
    // During a session, clicking a project only shows its tasks; the timer keeps
    // its subject until the user confirms a switch with the timer's button.
    if (isSessionInProgress() && id !== state.timer.activeProjectId) { viewedProjectId = id; renderAll(); return; }
    viewedProjectId = null;
    state.timer.activeProjectId = id; renderAll(); await persistState();
  }));
  els.projectList.querySelectorAll('[data-project-edit]').forEach((button) => button.addEventListener('click', async () => { const project = state.projects.find((item) => item.id === button.dataset.projectEdit); if (!project) return; const nextName = prompt(t('projects_renamePrompt'), project.name)?.trim(); if (!nextName) return; project.name = nextName; renderAll(); await persistState(); }));
  els.projectList.querySelectorAll('[data-project-delete]').forEach((button) => button.addEventListener('click', async () => { const projectId = button.dataset.projectDelete; const project = state.projects.find((item) => item.id === projectId); if (!project) return; if (!(await confirmAction({ title: t('confirm_deleteTitle'), message: t('projects_deleteConfirm', { name: project.name }), confirmLabel: t('projects_delete'), danger: true }))) return; const wasRunningSession = state.timer.activeProjectId === projectId && isSessionInProgress(); state.projects = state.projects.filter((item) => item.id !== projectId); state.sessions = state.sessions.filter((session) => session.projectId !== projectId); if (viewedProjectId === projectId) viewedProjectId = null; if (state.timer.activeProjectId === projectId) { if (wasRunningSession) { stopRunningTimer(); state.timer.isBreak = false; state.timer.remainingSeconds = state.settings.focusMinutes * 60; resetSessionCredit(); } state.timer.activeProjectId = viewedProjectId || (state.projects[0]?.id ?? null); viewedProjectId = null; } renderAll(); await persistState(); }));
  els.projectList.querySelectorAll('[data-project-category]').forEach((select) => select.addEventListener('change', async () => {
    // This is the "Move to" control: changing it moves the project to another
    // sphere while keeping its id, name, color, tasks and session history intact.
    const project = state.projects.find((item) => item.id === select.dataset.projectCategory);
    if (!project) return;
    project.category = PROJECT_CATEGORIES.includes(select.value) ? select.value : 'ecole';
    renderAll();
    await persistState();
  }));
}

function renderTimer() {
  const activeProject = getActiveProject();
  const totalSeconds = (state.timer.isBreak ? state.settings.breakMinutes : state.settings.focusMinutes) * 60;
  const progress = totalSeconds ? Math.max(0, (state.timer.remainingSeconds / totalSeconds) * 100) : 100;
  els.activeProjectTitle.textContent = activeProject ? activeProject.name : t('timer_noProject');
  els.modeChip.textContent = state.timer.isBreak ? t('timer_breakMode') : t('timer_focusMode');
  els.timeDisplay.textContent = formatTime(state.timer.remainingSeconds);
  els.timerRing.style.setProperty('--progress', progress.toFixed(2));
  els.breakLength.textContent = `${state.settings.breakMinutes}m`;
  els.focusMinutesInput.value = state.settings.focusMinutes;
  els.breakMinutesInput.value = state.settings.breakMinutes;
  els.startPauseBtn.textContent = state.timer.isRunning ? t('timer_pause') : t('timer_start');
  els.skipBtn.style.display = state.timer.isBreak ? 'inline-flex' : 'none';
  els.timerMessage.textContent = state.timer.isBreak ? (state.timer.isRunning ? t('timer_shortRecovery') : t('timer_breakReady')) : (state.timer.isRunning ? t('timer_stayWithTask') : t('timer_chooseProject'));
  const viewed = getViewedProject();
  const canSwitch = Boolean(viewed && activeProject && viewed.id !== activeProject.id && isSessionInProgress());
  if (els.timerSwitch) els.timerSwitch.hidden = !canSwitch;
  if (els.switchTimerProjectBtn && canSwitch) els.switchTimerProjectBtn.textContent = t('timer_switchTo', { name: viewed.name });
  els.focusProjectTitle.textContent = els.activeProjectTitle.textContent;
  els.focusTimeDisplay.textContent = els.timeDisplay.textContent;
  els.focusMessage.textContent = els.timerMessage.textContent;
  els.focusStartPauseBtn.textContent = els.startPauseBtn.textContent;
  els.focusTimerRing.style.setProperty('--progress', progress.toFixed(2));
  els.focusTimerRing.style.background = `radial-gradient(closest-side, var(--color-surface) 74%, transparent 75% 100%), conic-gradient(var(--color-primary) ${progress.toFixed(2)}%, color-mix(in srgb, var(--color-text) 10%, transparent) 0)`;
}

function renderStats() {
  const sphereSessionsList = currentSphereSessions();
  const sphereProjectsList = currentSphereProjects();
  const todaySessions = sphereSessionsList.filter((session) => isToday(session.completedAt));
  const totalMinutes = todaySessions.reduce((sum, session) => sum + session.minutes, 0);
  const activeProject = getViewedProject();
  const activeMinutes = activeProject ? todaySessions.filter((session) => session.projectId === activeProject.id).reduce((sum, session) => sum + session.minutes, 0) : 0;
  els.todayMinutes.textContent = totalMinutes;
  els.todaySessions.textContent = todaySessions.length;
  els.activeProjectMinutes.textContent = `${activeMinutes}m`;
  els.breakLength.textContent = `${state.settings.breakMinutes}m`;
  const totals = sphereProjectsList.map((project) => ({ ...project, minutes: todaySessions.filter((session) => session.projectId === project.id).reduce((sum, session) => sum + session.minutes, 0) })).sort((a, b) => b.minutes - a.minutes);
  if (!totals.length) return els.breakdownList.innerHTML = `<div class="empty-state">${t('breakdown_empty')}</div>`;
  const max = Math.max(...totals.map((project) => project.minutes), 1);
  els.breakdownList.innerHTML = totals.map((project) => `<div class="breakdown-row"><div class="breakdown-header" style="display:flex; justify-content:space-between; gap:1rem; align-items:center;"><span style="display:flex; align-items:center; gap:0.6rem; min-width:0;"><span class="project-dot" style="background:${project.color};"></span><span class="breakdown-name">${escapeHtml(project.name)}</span></span><span class="breakdown-minutes">${project.minutes} min</span></div><div class="breakdown-bar"><div class="breakdown-fill" style="width:${(project.minutes / max) * 100}%; background:${project.color};"></div></div></div>`).join('');
}

function renderHeatmapAndStreaks() {
  const sessions = currentSphereSessions();
  const daily = getDailyTotals(30, sessions);
  const values = daily.map((day) => day.total);
  const max = Math.max(...values, 1);
  const activeDays = daily.filter((day) => day.total > 0).length;
  const { current, best } = getStreaks(sessions);
  els.currentStreak.textContent = tPlural('streak_days', current);
  els.bestStreak.textContent = tPlural('streak_days', best);
  els.activeDays30.textContent = t('streak_active', { n: activeDays });
  els.heatmap.innerHTML = daily.map(({ date, total }) => {
    const level = total === 0 ? 0 : total < max * 0.25 ? 1 : total < max * 0.5 ? 2 : total < max * 0.75 ? 3 : 4;
    const paused = isDayPaused(date); // striped tile for paused days
    return `<div class="heatmap-cell heatmap-level-${level}${paused ? ' is-paused' : ''}" title="${formatDateISO(date)} · ${total} minutes${paused ? ` · ${t('pause_dayTitle')}` : ''}"><span>${date.getDate()}</span></div>`;
  }).join('');
}

function renderGoal() {
  const goal = getGoalTarget(currentRoute);
  // Sessions started during a pause never count toward the weekly goal (they stay in history and charts).
  const progressMinutes = getThisWeekMinutes(currentSphereSessions().filter((session) => !session.inPause));
  const percent = Math.min(100, Math.round((progressMinutes / goal) * 100));
  const remaining = Math.max(0, goal - progressMinutes);
  els.goalRing.style.setProperty('--goal-progress', percent);
  els.goalProgressPercent.textContent = `${percent}%`;
  els.goalProgressLabel.textContent = `${progressMinutes} / ${goal} min`;
  // Pause my progress (strict freeze): a week with paused days doesn't count, missed or reached.
  const pausedWeek = currentWeekTouchesPause();
  els.goalRemaining.textContent = pausedWeek ? t('pause_goalPaused') : remaining > 0 ? t('goal_minLeft', { n: remaining }) : t('goal_complete');
  els.goalMessage.textContent = pausedWeek ? t('pause_goalPausedMsg') : remaining > 0 ? t('goal_keepGoing') : t('goal_niceWork');
  if (els.goalMinutesInput) els.goalMinutesInput.value = goal;
}

function renderSubtaskList(task) {
  if (!task.subtasks.length) return `<p class="subtask-empty">${t('subtasks_empty')}</p>`;
  return task.subtasks.map((subtask) => `<div class="subtask-item ${subtask.completed ? 'completed' : ''}" data-subtask-id="${subtask.id}"><span class="subtask-drag-handle" aria-label="${t('subtasks_dragAria')}" title="${t('subtasks_dragAria')}">⠿</span><button class="subtask-check ${subtask.completed ? 'is-complete' : ''}" data-subtask-toggle="${task.id}|${subtask.id}" type="button" aria-label="${subtask.completed ? t('subtasks_markIncomplete') : t('subtasks_markComplete')}"></button><span class="subtask-title">${escapeHtml(subtask.title)}</span><span class="subtask-item-actions"><button class="mini-btn" data-subtask-edit="${task.id}|${subtask.id}" type="button">${t('projects_edit')}</button><button class="mini-btn warn" data-subtask-delete="${task.id}|${subtask.id}" type="button" aria-label="${t('subtasks_deleteAria')}">${t('projects_delete')}</button></span></div>`).join('');
}

function getSubtaskDragAfterElement(container, y) {
  const items = [...container.querySelectorAll('.subtask-item:not(.dragging)')];
  return items.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;
    if (offset < 0 && offset > closest.offset) return { offset, element: child };
    return closest;
  }, { offset: Number.NEGATIVE_INFINITY, element: null }).element;
}

function renderTasks() {
  const activeProject = getViewedProject();
  if (!activeProject) { els.taskProjectMeta.innerHTML = `<div class="empty-state">${t('tasks_selectProject')}</div>`; els.taskList.innerHTML = ''; return; }
  const openTasks = activeProject.tasks.filter((task) => !task.completed).length;
  els.taskProjectMeta.innerHTML = `<div style="display:flex; align-items:center; gap:0.75rem; flex-wrap:wrap;"><span class="project-dot" style="background:${activeProject.color};"></span><strong>${escapeHtml(activeProject.name)}</strong><span class="task-project-chip">${t('tasks_openTotal', { open: openTasks, total: activeProject.tasks.length })}</span></div>`;
  if (!activeProject.tasks.length) return els.taskList.innerHTML = `<div class="empty-state">${t('tasks_noTasks')}</div>`;
  const tasks = activeProject.tasks.slice().sort((a, b) => Number(a.completed) - Number(b.completed) || compareDueDates(a.dueDate, b.dueDate));
  els.taskList.innerHTML = tasks.map((task) => {
    const subtaskDone = task.subtasks.filter((subtask) => subtask.completed).length;
    const subtaskChip = task.subtasks.length ? `<span class="subtask-progress-chip">${t('subtasks_progress', { done: subtaskDone, total: task.subtasks.length })}</span>` : '';
    const expanded = expandedTaskIds.has(task.id);
    return `<article class="task-card ${task.completed ? 'completed' : ''}"><button class="task-check ${task.completed ? 'is-complete' : ''}" data-task-toggle="${task.id}" type="button" aria-label="${task.completed ? t('tasks_markIncomplete') : t('tasks_markComplete')}"></button><div class="task-main"><div class="task-topline"><span class="task-title">${escapeHtml(task.title)}</span><span class="priority-chip ${task.priority}">${translatePriority(task.priority)}</span>${subtaskChip}</div><div class="task-meta">${formatTaskMeta(task)}</div><div class="subtask-section ${expanded ? 'open' : ''}"><div class="subtask-list" data-task-id="${task.id}">${renderSubtaskList(task)}</div><div class="subtask-add-row"><input type="text" class="subtask-add-input" data-subtask-input="${task.id}" maxlength="80" placeholder="${t('subtasks_addPlaceholder')}" /><button class="mini-btn" data-subtask-add="${task.id}" type="button">${t('subtasks_add')}</button></div></div></div><div class="task-actions"><button class="mini-btn subtask-toggle-btn" data-task-expand="${task.id}" type="button" aria-expanded="${expanded}">${t('subtasks_toggle')} ${expanded ? '▴' : '▾'}</button><button class="mini-btn" data-task-edit="${task.id}" type="button">${t('projects_edit')}</button><button class="mini-btn warn" data-task-delete="${task.id}" type="button">${t('projects_delete')}</button></div></article>`;
  }).join('');
  els.taskList.querySelectorAll('[data-task-toggle]').forEach((button) => button.addEventListener('click', async () => { const task = activeProject.tasks.find((item) => item.id === button.dataset.taskToggle); if (!task) return; task.completed = !task.completed; if (task.completed) task.completedAt = new Date().toISOString(); else delete task.completedAt; renderAll(); await persistState(); }));
  els.taskList.querySelectorAll('[data-task-delete]').forEach((button) => button.addEventListener('click', async () => { activeProject.tasks = activeProject.tasks.filter((task) => task.id !== button.dataset.taskDelete); renderAll(); await persistState(); }));
  els.taskList.querySelectorAll('[data-task-edit]').forEach((button) => button.addEventListener('click', async () => { const task = activeProject.tasks.find((item) => item.id === button.dataset.taskEdit); if (!task) return; const nextTitle = prompt(t('tasks_renamePrompt'), task.title)?.trim(); if (!nextTitle) return; task.title = nextTitle; const nextDueDate = prompt(t('tasks_editDeadlinePrompt'), task.dueDate || '')?.trim(); task.dueDate = nextDueDate || null; const nextPriority = prompt(t('tasks_editPriorityPrompt'), task.priority)?.trim().toLowerCase(); if (['low', 'medium', 'high'].includes(nextPriority)) task.priority = nextPriority; renderAll(); await persistState(); }));
  els.taskList.querySelectorAll('[data-task-expand]').forEach((button) => button.addEventListener('click', () => {
    const taskId = button.dataset.taskExpand;
    if (expandedTaskIds.has(taskId)) expandedTaskIds.delete(taskId); else expandedTaskIds.add(taskId);
    renderTasks();
  }));
  els.taskList.querySelectorAll('[data-subtask-toggle]').forEach((button) => button.addEventListener('click', async () => {
    const [taskId, subtaskId] = button.dataset.subtaskToggle.split('|');
    const task = activeProject.tasks.find((item) => item.id === taskId);
    const subtask = task?.subtasks.find((item) => item.id === subtaskId);
    if (!subtask) return;
    subtask.completed = !subtask.completed;
    renderAll(); await persistState();
  }));
  els.taskList.querySelectorAll('[data-subtask-edit]').forEach((button) => button.addEventListener('click', async () => {
    const [taskId, subtaskId] = button.dataset.subtaskEdit.split('|');
    const task = activeProject.tasks.find((item) => item.id === taskId);
    const subtask = task?.subtasks.find((item) => item.id === subtaskId);
    if (!subtask) return;
    const nextTitle = prompt(t('subtasks_renamePrompt'), subtask.title)?.trim();
    if (!nextTitle) return;
    subtask.title = nextTitle;
    renderAll(); await persistState();
  }));
  els.taskList.querySelectorAll('[data-subtask-delete]').forEach((button) => button.addEventListener('click', async () => {
    const [taskId, subtaskId] = button.dataset.subtaskDelete.split('|');
    const task = activeProject.tasks.find((item) => item.id === taskId);
    if (!task) return;
    task.subtasks = task.subtasks.filter((item) => item.id !== subtaskId);
    renderAll(); await persistState();
  }));
  const addSubtask = async (taskId) => {
    const input = els.taskList.querySelector(`[data-subtask-input="${taskId}"]`);
    const title = input?.value.trim();
    if (!title) return;
    const task = activeProject.tasks.find((item) => item.id === taskId);
    if (!task) return;
    task.subtasks.push({ id: crypto.randomUUID(), title, completed: false });
    expandedTaskIds.add(taskId);
    renderAll(); await persistState();
  };
  els.taskList.querySelectorAll('[data-subtask-add]').forEach((button) => button.addEventListener('click', () => addSubtask(button.dataset.subtaskAdd)));
  els.taskList.querySelectorAll('[data-subtask-input]').forEach((input) => input.addEventListener('keydown', (event) => { if (event.key === 'Enter') { event.preventDefault(); addSubtask(input.dataset.subtaskInput); } }));
  els.taskList.querySelectorAll('.subtask-drag-handle').forEach((handle) => {
    handle.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      const item = handle.closest('.subtask-item');
      const listEl = item?.closest('.subtask-list');
      if (!item || !listEl) return;
      event.preventDefault();
      handle.setPointerCapture(event.pointerId);
      const state = { pointerId: event.pointerId, startY: event.clientY };
      item.classList.add('dragging');
      item.style.position = 'relative';
      item.style.zIndex = '5';
      const rebase = (moveEvent) => { item.style.transform = 'none'; state.startY = moveEvent.clientY; handle.setPointerCapture(moveEvent.pointerId); };
      const onMove = (moveEvent) => {
        if (moveEvent.pointerId !== state.pointerId) return;
        moveEvent.preventDefault();
        item.style.transform = `translateY(${moveEvent.clientY - state.startY}px)`;
        const afterElement = getSubtaskDragAfterElement(listEl, moveEvent.clientY);
        if (afterElement == null) {
          if (listEl.lastElementChild !== item) { listEl.appendChild(item); rebase(moveEvent); }
        } else if (afterElement !== item) {
          listEl.insertBefore(item, afterElement);
          rebase(moveEvent);
        }
      };
      const onUp = async (upEvent) => {
        if (upEvent.pointerId !== state.pointerId) return;
        handle.removeEventListener('pointermove', onMove);
        handle.removeEventListener('pointerup', onUp);
        handle.removeEventListener('pointercancel', onUp);
        item.style.transform = '';
        item.style.position = '';
        item.style.zIndex = '';
        item.classList.remove('dragging');
        const task = activeProject.tasks.find((t) => t.id === listEl.dataset.taskId);
        if (task) {
          const orderedIds = Array.from(listEl.querySelectorAll('.subtask-item')).map((el) => el.dataset.subtaskId);
          task.subtasks.sort((a, b) => orderedIds.indexOf(a.id) - orderedIds.indexOf(b.id));
          await persistState();
        }
      };
      handle.addEventListener('pointermove', onMove);
      handle.addEventListener('pointerup', onUp);
      handle.addEventListener('pointercancel', onUp);
    });
  });
}

function renderDeadlines() {
  const upcoming = getAllUpcomingTasks(currentSphereProjects());
  if (!upcoming.length) return els.deadlineList.innerHTML = `<div class="empty-state">${t('deadlines_empty')}</div>`;
  els.deadlineList.innerHTML = upcoming.slice(0, 8).map(({ project, task }) => { const deadline = getDeadlineDescriptor(task.dueDate); return `<article class="deadline-card"><span class="deadline-dot" style="background:${project.color};"></span><div class="deadline-main"><div class="deadline-topline"><span class="deadline-project">${escapeHtml(task.title)}</span><span class="priority-chip ${task.priority}">${translatePriority(task.priority)}</span></div><div class="deadline-meta">${t('deadline_meta', { name: escapeHtml(project.name), date: formatDate(task.dueDate) })}</div></div><div class="deadline-days ${deadline.className}">${deadline.label}</div></article>`; }).join('');
}

function renderSessions() {
  const sessions = currentSphereSessions();
  if (!sessions.length) return els.sessionList.innerHTML = `<div class="empty-state">${t('history_empty')}</div>`;
  els.sessionList.innerHTML = sessions.slice().sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt)).slice(0, 18).map((session) => `<article class="session-item"><span class="session-dot" style="background:${session.color};"></span><div><div class="session-title">${escapeHtml(session.projectName)}</div><div class="session-date">${formatDateTime(session.completedAt)}</div></div><div style="text-align:right;"><div class="session-title">${session.minutes}m</div><div class="session-time">${t('history_focusLabel')}</div></div></article>`).join('');
}

function renderWeeklyChart() {
  const sessions = currentSphereSessions();
  const days = Array.from({ length: 7 }, (_, offset) => { const date = new Date(); date.setHours(0,0,0,0); date.setDate(date.getDate() - (6 - offset)); return date; });
  const totals = days.map((date) => ({ date, total: sessions.filter((session) => sameDay(new Date(session.completedAt), date)).reduce((sum, session) => sum + session.minutes, 0) }));
  const max = Math.max(...totals.map((item) => item.total), 1);
  els.weeklyChart.innerHTML = totals.map(({ date, total }) => `<div class="day-column${isDayPaused(date) ? ' is-paused' : ''}"${isDayPaused(date) ? ` title="${t('pause_dayTitle')}"` : ''}><div class="day-minutes">${total}m</div><div class="day-bar-wrap"><div class="day-bar" style="height:${Math.max(8, (total / max) * 180)}px;"></div></div><div class="day-label">${date.toLocaleDateString(currentLocale(), { weekday: 'short' })}</div></div>`).join('');
}

// --- Analytics page ----------------------------------------------------
// All maths lives in assets/analytics.js (window.CTAnalytics); this section only
// picks the data for the chosen scope and turns the results into HTML.
let analyticsScope = 'all';

function anFmt(value, digits = 0) {
  if (value === null || value === undefined || !Number.isFinite(value)) return '–';
  return Number(value).toLocaleString(currentLocale(), { minimumFractionDigits: 0, maximumFractionDigits: digits });
}
function anPct(ratio) { return ratio === null || ratio === undefined ? '–' : t('an_pctValue', { n: anFmt(ratio * 100, 0) }); }
function anP(p) { return p === null || p === undefined ? '' : (p < 0.001 ? t('an_pLess') : t('an_pEquals', { p: anFmt(p, 3) })); }
function anWeekdayName(index) { return capitalize(new Date(2024, 0, 1 + index).toLocaleDateString(currentLocale(), { weekday: 'long' })); }
function anPanel(eyebrow, heading, body, cls = '') {
  return `<article class="panel ${cls}"><div class="section-head compact"><div><p class="eyebrow">${eyebrow}</p><h2>${heading}</h2></div></div>${body}</article>`;
}
function anNote(text) { return `<p class="helper-text an-note">${text}</p>`; }
function anEmpty(text) { return `<div class="empty-state">${text}</div>`; }
function anCard(label, value, unit, accent, sub) {
  return `<div class="stat-card ${accent ? 'accent-card' : ''}"><span>${label}</span><strong>${value}${unit ? `<small> ${unit}</small>` : ''}</strong>${sub ? `<span class="an-sub">${sub}</span>` : ''}</div>`;
}

function analyticsScopeData() {
  const everything = analyticsScope === 'all';
  const projects = everything ? state.projects : state.projects.filter((project) => (project.category || 'ecole') === analyticsScope);
  const ids = new Set(projects.map((project) => project.id));
  const sessions = everything ? state.sessions : state.sessions.filter((session) => ids.has(session.projectId));
  return { projects, sessions, goal: getGoalTarget(everything ? 'dashboard' : analyticsScope) };
}

function renderAnalytics() {
  if (!els.analyticsBody || currentRoute !== 'analytics') return;
  els.analyticsScope.setAttribute('aria-label', t('an_scopeLabel'));
  els.analyticsScope.innerHTML = `<span class="an-scope-label">${t('an_scopeLabel')}</span>` + ['all', ...PROJECT_CATEGORIES].map((scope) =>
    `<button type="button" data-an-scope="${scope}" aria-pressed="${scope === analyticsScope}">${scope === 'all' ? t('an_scopeAll') : t(`category_${scope}`)}</button>`).join('');
  els.analyticsScope.querySelectorAll('[data-an-scope]').forEach((button) => button.addEventListener('click', () => { analyticsScope = button.dataset.anScope; renderAnalytics(); }));

  if (!window.CTAnalytics) { els.analyticsBody.innerHTML = anEmpty('analytics.js did not load. Make sure assets/analytics.js is next to app.js.'); return; }
  const { projects, sessions, goal } = analyticsScopeData();
  const r = window.CTAnalytics.compute({
    sessions, projects, goal, allSessions: state.sessions,
    pauses: getPausePeriods(), // Pause my progress: paused days/weeks are left out
    sphereData: PROJECT_CATEGORIES.map((sphere) => ({ sphere, goal: getGoalTarget(sphere), sessions: sphereSessions(sphere) }))
  });
  if (!r.hasData && !r.tasks.totalTasks) { els.analyticsBody.innerHTML = `<div class="an-wide">${anEmpty(t('an_noData'))}</div>`; return; }

  // Two balanced columns per block (so short panels never leave gaps), with the
  // chart and the per-project list spanning the full width.
  const column = (...panels) => `<div class="an-col">${panels.join('')}</div>`;
  // Pause my progress: say how many days/weeks were left out (only when something was).
  const pauseNote = r.pause && (r.pause.days || r.pause.weeks)
    ? anPanel(t('pause_eyebrow'), t('pause_heading'), anNote(t('pause_anNote', { days: r.pause.days, weeks: r.pause.weeks })), 'an-wide')
    : '';
  els.analyticsBody.innerHTML = [
    pauseNote,
    column(anDailyPanel(r), anWeekendPanel(r)), column(anWeekdayPanel(r), anGoalPanel(r, goal)),
    anTrendPanel(r, goal),
    column(anForecastPanel(r, goal), anStreakPanel(r)), column(anPlanPanel(r), anLatePanel(r), anSubtaskPanel(r)),
    anProjectPanel(r)
  ].join('');
}

function anDailyPanel(r) {
  const d = r.daily;
  const head = [t('an_daily_eyebrow'), t('an_daily_heading')];
  if (d.n < 2) return anPanel(...head, anEmpty(tPlural('an_needDays', 2)));
  return anPanel(...head,
    `<div class="an-stats">${anCard(t('an_mean'), anFmt(d.mean, 1), t('an_min'), true)}${anCard(t('an_median'), anFmt(d.median, 1), t('an_min'))}${anCard(t('an_sd'), anFmt(d.sd, 1), t('an_min'))}</div>`
    + anNote(`${tPlural('an_basedOnDays', d.n)} ${t('an_daily_help')}`));
}

function anWeekdayPanel(r) {
  const head = [t('an_weekday_eyebrow'), t('an_weekday_heading')];
  if (r.daily.n < 7) return anPanel(...head, anEmpty(tPlural('an_needDays', 7)));
  const w = r.weekdays;
  const max = Math.max(...w.days.map((day) => day.mean || 0), 1);
  const rows = w.days.map((day) => {
    const isBest = w.best && w.best.index === day.index, isWorst = w.worst && w.worst.index === day.index;
    const tag = isBest ? `<span class="an-tag">${t('an_best')}</span>` : isWorst ? `<span class="an-tag">${t('an_worst')}</span>` : '';
    return `<div class="breakdown-row an-day ${isBest ? 'best' : ''} ${isWorst ? 'worst' : ''}"><div class="breakdown-header"><span class="breakdown-name">${anWeekdayName(day.index)}${tag}</span><span class="breakdown-minutes">${anFmt(day.mean, 0)} ${t('an_min')}</span></div><div class="breakdown-bar"><div class="breakdown-fill" style="width:${((day.mean || 0) / max) * 100}%"></div></div></div>`;
  }).join('');
  const summary = w.best
    ? `<div class="an-stats">${anCard(t('an_bestDay'), anWeekdayName(w.best.index), '', true, t('an_avgMin', { n: anFmt(w.best.mean, 0) }))}${anCard(t('an_worstDay'), anWeekdayName(w.worst.index), '', false, t('an_avgMin', { n: anFmt(w.worst.mean, 0) }))}</div>`
    : anNote(t('an_weekday_even'));
  return anPanel(...head, summary + `<div class="breakdown-list">${rows}</div>`);
}

function anWeekendPanel(r) {
  const head = [t('an_we_eyebrow'), t('an_we_heading')];
  const test = r.weekend.test;
  if (!test) return anPanel(...head, anEmpty(t('an_we_need')));
  let verdict;
  if (test.degenerate) verdict = t('an_we_flat');
  else if (test.p < 0.05) verdict = t(test.diff > 0 ? 'an_we_weekdayMore' : 'an_we_weekendMore', { n: anFmt(Math.abs(test.diff), 0) });
  else verdict = t('an_we_same');
  const stats = test.degenerate ? '' : anNote(t('an_we_test', { t: anFmt(test.t, 2), df: anFmt(test.df, 1), p: anP(test.p) }));
  return anPanel(...head,
    `<div class="an-stats">${anCard(t('an_weekdays'), anFmt(test.mean1, 1), t('an_perDay'), false, t('an_daysCounted', { n: test.n1 }))}${anCard(t('an_weekends'), anFmt(test.mean2, 1), t('an_perDay'), false, t('an_daysCounted', { n: test.n2 }))}</div>`
    + `<p class="an-verdict">${verdict}</p>` + stats);
}

function anGoalPanel(r, goal) {
  const head = [t('an_goal_eyebrow'), t('an_goal_heading')];
  const g = r.goal;
  if (!g.weeks) return anPanel(...head, anEmpty(tPlural('an_needWeeks', 1)));
  const pct = Math.round(g.rate * 100);
  return anPanel(...head,
    `<div class="goal-panel"><div class="goal-ring" style="--goal-progress:${pct}"><div class="goal-ring-core"><strong>${anPct(g.rate)}</strong><span>${g.hit} / ${g.weeks}</span></div></div><div class="goal-copy"><div class="goal-line"><strong>${t('an_goal_detail', { goal: anFmt(goal), hit: g.hit, weeks: g.weeks })}</strong></div></div></div>`
    + anNote(`${t('an_goal_help')} ${t('an_weeksNote')}`));
}

function anTrendChart(r, goal) {
  const weeks = r.trend.weeks, fit = r.trend.fit;
  const MAXW = 26;
  const offset = Math.max(0, weeks.length - MAXW);
  const shown = weeks.slice(offset);
  const fc = r.forecast ? (r.forecast.ses !== null ? (r.forecast.ma + r.forecast.ses) / 2 : r.forecast.ma) : null;
  const W = 640, H = 230, L = 40, R = 12, T = 12, B = 30;
  const slots = shown.length + (fc !== null ? 1 : 0);
  const slot = (W - L - R) / slots, bw = Math.max(4, slot * 0.64);
  const top = Math.max(goal, fc || 0, ...shown.map((w) => w.minutes), 1) * 1.1;
  const y = (v) => T + (H - T - B) * (1 - v / top);
  const x = (i) => L + slot * i + (slot - bw) / 2;
  const step = top > 600 ? 300 : top > 240 ? 120 : top > 120 ? 60 : 30;
  let svg = '';
  for (let v = 0; v <= top; v += step) svg += `<line class="an-grid-line" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
  shown.forEach((w, i) => {
    const h = Math.max(1, y(0) - y(w.minutes));
    svg += `<rect class="${w.minutes >= goal ? 'an-bar-hit' : 'an-bar-miss'}" x="${x(i)}" y="${y(w.minutes)}" width="${bw}" height="${h}" rx="2"><title>${formatDate(window.CTAnalytics.dayKey(w.monday))}: ${w.minutes} ${t('an_min')}</title></rect>`;
  });
  svg += `<line class="an-goal-line" x1="${L}" x2="${W - R}" y1="${y(goal)}" y2="${y(goal)}"/>`;
  if (fit) {
    const at = (i) => fit.intercept + fit.slope * (offset + i);
    svg += `<line class="an-trend-line" x1="${x(0) + bw / 2}" y1="${y(Math.max(0, at(0)))}" x2="${x(shown.length - 1) + bw / 2}" y2="${y(Math.max(0, at(shown.length - 1)))}"/>`;
  }
  if (fc !== null) {
    const i = shown.length;
    svg += `<rect class="an-bar-forecast" x="${x(i)}" y="${y(fc)}" width="${bw}" height="${Math.max(1, y(0) - y(fc))}" rx="2"><title>${t('an_legend_fc')}: ${anFmt(fc)} ${t('an_min')}</title></rect><text x="${x(i) + bw / 2}" y="${H - 10}" text-anchor="middle">${t('an_next')}</text>`;
  }
  const label = (i) => `<text x="${x(i) + bw / 2}" y="${H - 10}" text-anchor="${i === 0 ? 'start' : i === shown.length - 1 ? 'end' : 'middle'}">${formatDate(window.CTAnalytics.dayKey(shown[i].monday))}</text>`;
  if (shown.length) { svg += label(0); if (shown.length > 2) svg += label(Math.floor((shown.length - 1) / 2)); if (shown.length > 1 && fc === null) svg += label(shown.length - 1); }
  const legend = `<div class="an-legend"><span>${t('an_legend_hit')}</span><span class="lg-miss">${t('an_legend_miss')}</span><span class="lg-goal">${t('an_legend_goal')}</span>${fit ? `<span class="lg-trend">${t('an_legend_trend')}</span>` : ''}${fc !== null ? `<span class="lg-fc">${t('an_legend_fc')}</span>` : ''}</div>`;
  return `<svg class="an-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('an_chartLabel', { n: shown.length })}">${svg}</svg>${legend}`;
}

function anTrendPanel(r, goal) {
  const head = [t('an_trend_eyebrow'), t('an_trend_heading')];
  const fit = r.trend.fit;
  if (!fit) return anPanel(...head, anEmpty(tPlural('an_needWeeks', 3)), 'an-wide');
  const significant = fit.p < 0.05;
  const verdict = !significant ? t('an_trend_flat') : t(fit.slope > 0 ? 'an_trend_up' : 'an_trend_down', { n: anFmt(Math.abs(fit.slope), 1) });
  const signed = `${fit.slope > 0 ? '+' : fit.slope < 0 ? '−' : ''}${anFmt(Math.abs(fit.slope), 1)}`;
  return anPanel(...head,
    `<div class="an-stats">${anCard(t('an_slope'), signed, t('an_slopeUnit'), true)}${anCard(t('an_r2'), anPct(fit.r2), '')}${anCard(t('an_pValue'), fit.p < 0.001 ? `< ${anFmt(0.001, 3)}` : anFmt(fit.p, 3), '', false, tPlural('an_weeksCount', fit.n))}</div>`
    + `<p class="an-verdict">${verdict}</p>` + anTrendChart(r, goal) + anNote(`${t('an_trend_help')} ${t('an_weeksNote')}`), 'an-wide');
}

function anForecastPanel(r, goal) {
  const head = [t('an_fc_eyebrow'), t('an_fc_heading')];
  const f = r.forecast;
  if (!f) return anPanel(...head, anEmpty(tPlural('an_needWeeks', 2)));
  const cards = anCard(t('an_fc_ma', { n: f.window }), anFmt(f.ma, 0), t('an_min'), true)
    + (f.ses !== null ? anCard(t('an_fc_ses', { a: anFmt(f.alpha, 2) }), anFmt(f.ses, 0), t('an_min')) : '');
  const mid = f.ses !== null ? (f.ma + f.ses) / 2 : f.ma;
  return anPanel(...head,
    `<div class="an-stats">${cards}</div>`
    + (f.ses === null ? anNote(t('an_fc_needMore')) : '')
    + `<p class="an-verdict">${t('an_fc_vsGoal', { pct: anFmt((mid / goal) * 100, 0), goal: anFmt(goal) })}</p>`
    + anNote(t('an_fc_help')));
}

function anStreakPanel(r) {
  const head = [t('an_streak_eyebrow'), t('an_streak_heading')];
  const s = r.streaks;
  if (!s.count) return anPanel(...head, anEmpty(t('an_streak_none')));
  return anPanel(...head,
    `<div class="an-stats">${anCard(t('an_streak_avg'), anFmt(s.avgLength, 1), t('an_days', { n: '' }).trim(), true)}${anCard(t('an_streak_count'), anFmt(s.count), '')}${anCard(t('an_streak_longest'), anFmt(s.longest), t('an_days', { n: '' }).trim())}</div>`
    + (s.ongoing ? anNote(t('an_streak_ongoing', { n: s.ongoing.length })) : '')
    );
}

function anPlanPanel(r) {
  const head = [t('an_plan_eyebrow'), t('an_plan_heading')];
  const max = Math.max(...r.planned.map((p) => Math.max(p.goal, p.avgActual || 0)), 1);
  const rows = r.planned.map((p) => {
    const over = p.ratio !== null && p.ratio >= 1;
    return `<div class="breakdown-row"><div class="breakdown-header" style="display:flex; justify-content:space-between; gap:1rem; align-items:center;"><span class="breakdown-name">${t(`category_${p.sphere}`)}</span><span class="breakdown-minutes">${p.weeks ? `${anFmt(p.avgActual, 0)} / ${anFmt(p.goal)} ${t('an_min')} · ${anPct(p.ratio)}` : `${anFmt(p.goal)} ${t('an_min')}`}</span></div>`
      + `<div class="an-bar-pair"><div class="breakdown-bar" title="${t('an_plan_planned')}"><div class="breakdown-fill planned" style="width:${(p.goal / max) * 100}%"></div></div>`
      + (p.weeks ? `<div class="breakdown-bar" title="${t('an_plan_actual')}"><div class="breakdown-fill actual ${over ? 'over' : ''}" style="width:${((p.avgActual || 0) / max) * 100}%"></div></div>` : '')
      + `</div><div class="an-bar-caption"><span>${p.weeks ? '' : t('an_plan_noWeeks')}</span><span>${t('an_plan_thisWeek', { n: anFmt(p.thisWeek) })}</span></div></div>`;
  }).join('');
  return anPanel(...head,
    `<div class="an-legend"><span style="--lg:color-mix(in srgb, var(--color-text) 28%, transparent)">${t('an_plan_planned')}</span><span>${t('an_plan_actual')}</span></div><div class="breakdown-list">${rows}</div>` + anNote(`${t('an_plan_help')} ${t('an_weeksNote')}`));
}

function anLatePanel(r) {
  const head = [t('an_late_eyebrow'), t('an_late_heading')];
  const o = r.tasks.overdue;
  if (!o.withDeadline) return anPanel(...head, anEmpty(t('an_late_noDeadlines')));
  const legacy = o.legacyDone ? anNote(t('an_late_legacy', { n: o.legacyDone })) : '';
  if (!o.count) return anPanel(...head, anEmpty(t('an_late_none')) + legacy);
  const lines = [o.open.n ? `<li>${t('an_late_open', { n: o.open.n, d: anFmt(o.open.avgDays, 1) })}</li>` : '', o.done.n ? `<li>${t('an_late_done', { n: o.done.n, d: anFmt(o.done.avgDays, 1) })}</li>` : ''].join('');
  return anPanel(...head,
    `<div class="an-stats">${anCard(t('an_late_avg'), anFmt(o.avgDays, 1), t('an_days', { n: '' }).trim(), true)}${anCard(t('an_late_count'), anFmt(o.count), '')}</div><ul class="an-note helper-text" style="margin:0; padding-left:1.1rem;">${lines}</ul>${legacy}`);
}

function anSubtaskPanel(r) {
  const head = [t('an_tasks_eyebrow'), t('an_sub_heading')];
  const s = r.tasks.subtasks;
  if (!s.withSubs.n || !s.without.n) return anPanel(...head, anEmpty(t('an_sub_need')));
  const diff = s.test ? s.test.diff : 0;
  const headline = Math.abs(diff) < 0.005 ? t('an_sub_equal') : t(diff > 0 ? 'an_sub_better' : 'an_sub_worse');
  const sig = s.test && s.test.p < 0.05 ? t('an_sub_sig', { p: anP(s.test.p) }) : t('an_sub_ns', { p: anP(s.test ? s.test.p : null) });
  return anPanel(...head,
    `<div class="an-stats">${anCard(t('an_sub_with'), anPct(s.withSubs.rate), '', true, t('an_sub_done', { done: s.withSubs.done, n: s.withSubs.n }))}${anCard(t('an_sub_without'), anPct(s.without.rate), '', false, t('an_sub_done', { done: s.without.done, n: s.without.n }))}</div>`
    + `<p class="an-verdict">${headline}</p>` + anNote(sig));
}

function anProjectPanel(r) {
  const head = [t('an_tasks_eyebrow'), t('an_proj_heading')];
  const list = r.tasks.perProject.filter((p) => p.total > 0).sort((a, b) => b.rate - a.rate || b.total - a.total);
  if (!list.length) return anPanel(...head, anEmpty(t('an_proj_none')), 'an-wide');
  const rows = list.map((p) => `<div class="breakdown-row"><div class="breakdown-header" style="display:flex; justify-content:space-between; gap:1rem; align-items:center;"><span style="display:flex; align-items:center; gap:0.6rem; min-width:0;"><span class="project-dot" style="background:${p.color};"></span><span class="breakdown-name">${escapeHtml(p.name)}</span></span><span class="breakdown-minutes">${t('an_proj_done', { done: p.done, total: p.total })} · ${anPct(p.rate)}</span></div><div class="breakdown-bar"><div class="breakdown-fill" style="width:${p.rate * 100}%; background:${p.color};"></div></div></div>`).join('');
  return anPanel(...head, `<div class="breakdown-list">${rows}</div>`, 'an-wide');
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
    // Part of this session may already have been credited to a previous subject.
    const minutes = Math.max(0, state.settings.focusMinutes - (Number(state.timer.creditedMinutes) || 0));
    if (activeProject && minutes > 0) state.sessions.push({ id: crypto.randomUUID(), projectId: activeProject.id, projectName: activeProject.name, color: activeProject.color, minutes, completedAt: new Date().toISOString(), ...pauseMark() });
    resetSessionCredit(); syncViewToTimer();
    state.timer.isBreak = true; state.timer.remainingSeconds = state.settings.breakMinutes * 60;
  } else { state.timer.isBreak = false; state.timer.remainingSeconds = state.settings.focusMinutes * 60; }
  renderAll(); await persistState();
}

function enterFocusMode() {
  renderTimer();
  els.focusOverlay.classList.add('active');
  const el = els.focusOverlay;
  const request = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
  if (request) request.call(el).catch(() => {});
}
function exitFocusMode() {
  els.focusOverlay.classList.remove('active');
  const exit = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
  const fsEl = document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement;
  if (fsEl && exit) exit.call(document).catch(() => {});
}
function stopRunningTimer() { state.timer.isRunning = false; state.timer.startedAt = null; state.timer.expectedEndAt = null; }
function recoverRunningTimer() {
  if (!state.timer.isRunning || !state.timer.expectedEndAt) return stopRunningTimer();
  const remaining = Math.max(0, Math.round((state.timer.expectedEndAt - Date.now()) / 1000));
  if (remaining <= 0) { state.timer.isRunning = false; state.timer.remainingSeconds = state.timer.isBreak ? state.settings.breakMinutes * 60 : state.settings.focusMinutes * 60; state.timer.startedAt = null; state.timer.expectedEndAt = null; resetSessionCredit(); }
  else state.timer.remainingSeconds = remaining;
}
function getActiveProject() { return state.projects.find((project) => project.id === state.timer.activeProjectId) ?? null; }

// --- Session protection (subject switch, reset, length change) -----------
// A focus session is "in progress" when the timer runs, or is paused with time elapsed.
function isSessionInProgress() {
  if (state.timer.isBreak) return false;
  return Boolean(state.timer.isRunning) || state.timer.remainingSeconds < state.settings.focusMinutes * 60;
}
// Project shown in the sidebar and task board (may differ from the timer's during a session).
function getViewedProject() {
  if (viewedProjectId) {
    const viewed = state.projects.find((project) => project.id === viewedProjectId);
    if (viewed) return viewed;
    viewedProjectId = null;
  }
  return getActiveProject();
}
function resetSessionCredit() { state.timer.creditedMinutes = 0; }
// Once no session is in progress, the timer follows the project the user is looking at.
function syncViewToTimer() {
  if (viewedProjectId && state.projects.some((project) => project.id === viewedProjectId)) state.timer.activeProjectId = viewedProjectId;
  viewedProjectId = null;
}
// Styled confirmation dialog; resolves to true only if the user confirms.
function confirmAction({ title, message, confirmLabel, danger = false }) {
  const dialog = document.getElementById('confirmDialog');
  if (!dialog || typeof dialog.showModal !== 'function') return Promise.resolve(window.confirm(`${title}\n\n${message}`));
  if (dialog.open) return Promise.resolve(false);
  document.getElementById('confirmTitle').textContent = title;
  document.getElementById('confirmMessage').textContent = message;
  const okBtn = document.getElementById('confirmOkBtn');
  const cancelBtn = document.getElementById('confirmCancelBtn');
  okBtn.textContent = confirmLabel;
  okBtn.className = `btn ${danger ? 'btn-danger' : 'btn-primary'}`;
  cancelBtn.textContent = t('confirm_cancel');
  dialog.returnValue = '';
  return new Promise((resolve) => {
    dialog.addEventListener('close', () => resolve(dialog.returnValue === 'confirm'), { once: true });
    dialog.showModal();
    cancelBtn.focus();
  });
}
async function confirmDurationChange() {
  if (!isSessionInProgress()) return true;
  return confirmAction({ title: t('confirm_durationTitle'), message: t('confirm_durationMessage'), confirmLabel: t('confirm_durationConfirm') });
}
// Option B: credit the time already studied to the current subject, then keep
// the session going for the newly selected subject.
async function switchTimerToViewedProject() {
  const from = getActiveProject();
  const to = getViewedProject();
  if (!from || !to || from.id === to.id || !isSessionInProgress()) return;
  const pendingNow = () => Math.max(0, Math.round((state.settings.focusMinutes * 60 - state.timer.remainingSeconds) / 60) - (Number(state.timer.creditedMinutes) || 0));
  const shown = pendingNow();
  const message = shown > 0
    ? t('confirm_switchMessage', { from: from.name, to: to.name, minutes: shown })
    : t('confirm_switchMessageNoTime', { from: from.name, to: to.name });
  const ok = await confirmAction({ title: t('confirm_switchTitle'), message, confirmLabel: t('confirm_switchConfirm') });
  if (!ok) return;
  // Recompute: the timer kept running while the dialog was open.
  const credit = pendingNow();
  if (credit > 0) {
    state.sessions.push({ id: crypto.randomUUID(), projectId: from.id, projectName: from.name, color: from.color, minutes: credit, completedAt: new Date().toISOString(), ...pauseMark() });
    state.timer.creditedMinutes = (Number(state.timer.creditedMinutes) || 0) + credit;
  }
  state.timer.activeProjectId = to.id;
  viewedProjectId = null;
  renderAll();
  await persistState();
}
function getProjectTotalMinutes(projectId) { return state.sessions.filter((session) => session.projectId === projectId).reduce((sum, session) => sum + session.minutes, 0); }
function getAllUpcomingTasks(projects = state.projects) { return projects.flatMap((project) => project.tasks.filter((task) => task.dueDate && !task.completed).map((task) => ({ project, task }))).sort((a, b) => compareDueDates(a.task.dueDate, b.task.dueDate)); }
function compareDueDates(a, b) { if (!a && !b) return 0; if (!a) return 1; if (!b) return -1; return new Date(`${a}T00:00:00`).getTime() - new Date(`${b}T00:00:00`).getTime(); }
function formatTaskMeta(task) { const parts = [task.completed ? t('tasks_completed') : t('tasks_open')]; if (task.dueDate) { const descriptor = getDeadlineDescriptor(task.dueDate); parts.push(t('tasks_due', { date: formatDate(task.dueDate) })); parts.push(descriptor.label); } else parts.push(t('tasks_noDeadline')); return parts.join(' · '); }
function getDeadlineDescriptor(dateString) { const today = new Date(); today.setHours(0,0,0,0); const due = new Date(`${dateString}T00:00:00`); due.setHours(0,0,0,0); const diffDays = Math.round((due.getTime() - today.getTime()) / 86400000); if (diffDays < 0) return { label: tPlural('deadline_late', Math.abs(diffDays)), className: 'overdue' }; if (diffDays === 0) return { label: t('deadline_today'), className: 'today' }; if (diffDays === 1) return { label: t('deadline_oneDayLeft'), className: 'soon' }; return { label: t('deadline_daysLeft', { n: diffDays }), className: diffDays <= 3 ? 'soon' : '' }; }
function getDailyTotals(daysBack, sessions = state.sessions) {
  return Array.from({ length: daysBack }, (_, index) => {
    const date = new Date(); date.setHours(0,0,0,0); date.setDate(date.getDate() - (daysBack - 1 - index));
    const total = sessions.filter((session) => sameDay(new Date(session.completedAt), date)).reduce((sum, session) => sum + session.minutes, 0);
    return { date, total };
  });
}
function getStreaks(sessions = state.sessions) {
  // Pause my progress (strict freeze): paused days are removed, so they never grow or break a streak.
  // Today with no study yet doesn't break the streak: the day isn't over, so we count up to yesterday.
  const days = getDailyTotals(365, sessions.filter((session) => !session.inPause)); // sessions started during a pause never count
  if (days.length && days[days.length - 1].total === 0) days.pop();
  // The day the pause was turned on stays in when it has counted study (done before pausing).
  const daily = days.filter((day) => !isDayPaused(day.date) || (day.total > 0 && isPauseStartDay(day.date))).map((day) => day.total > 0 ? 1 : 0);
  let best = 0, current = 0, running = 0;
  for (const value of daily) { running = value ? running + 1 : 0; if (running > best) best = running; }
  for (let i = daily.length - 1; i >= 0; i--) { if (daily[i]) current++; else break; }
  return { current, best };
}
function getThisWeekMinutes(sessions = state.sessions) {
  const now = new Date();
  const day = now.getDay();
  const diffToMonday = (day + 6) % 7;
  const monday = new Date(now); monday.setHours(0,0,0,0); monday.setDate(now.getDate() - diffToMonday);
  return sessions.filter((session) => new Date(session.completedAt) >= monday).reduce((sum, session) => sum + session.minutes, 0);
}

// --- Pause my progress (term break) ------------------------------------
// After final exams, a student can pause their progress. While a day is paused:
//   - STRICT FREEZE: a paused day never grows or breaks a streak, even if you studied,
//   - a week that contains a paused day doesn't count toward the weekly goal (missed or reached),
//   - analytics (assets/analytics.js) leave those days/weeks out of averages.
// Sessions STARTED during a pause are saved with { inPause: true }: they show in history, today's
// minutes and charts, but never count. On the day the pause is turned on, study done before
// (or a session already running) still counts: that day is kept when it has such study.
// Loi 25 (data minimisation): we only store the start and end DATE of each
// pause, as local 'YYYY-MM-DD' strings in state.settings.pausePeriods:
//   [{ start: '2026-12-18', end: null }]   end === null -> pause is still on.
// Past pauses are kept (dates only) so streaks/stats stay the same after resuming.
const PAUSE_DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const MAX_PAUSE_PERIODS = 50; // safety cap so the list can't grow forever

// Local calendar day as 'YYYY-MM-DD' (formatDateISO uses UTC, which can be the wrong day in Quebec evenings).
function localDayKey(date) {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function localDayKeyOffset(days) { const d = new Date(); d.setDate(d.getDate() + days); return localDayKey(d); }

// Keep only well-formed periods (start/end dates, nothing else), oldest first.
function sanitizePausePeriods(raw) {
  if (!Array.isArray(raw)) return [];
  const list = raw
    .filter((p) => p && PAUSE_DAY_RE.test(p.start) && (p.end == null || (PAUSE_DAY_RE.test(p.end) && p.end >= p.start)))
    .map((p) => ({ start: p.start, end: p.end == null ? null : p.end }))
    .sort((a, b) => (a.start < b.start ? -1 : a.start > b.start ? 1 : 0));
  // Only the last period may still be open; close any other at its own start day.
  list.forEach((p, i) => { if (p.end === null && i < list.length - 1) p.end = p.start; });
  return list.slice(-MAX_PAUSE_PERIODS);
}
function getPausePeriods() { return Array.isArray(state.settings.pausePeriods) ? state.settings.pausePeriods : []; }
function getActivePause() { const list = getPausePeriods(); const last = list[list.length - 1]; return last && last.end === null ? last : null; }
function isDayPaused(date) {
  const key = localDayKey(date), today = localDayKey(new Date());
  return getPausePeriods().some((p) => key >= p.start && key <= (p.end || today));
}
// The day a pause was turned on: study done before pausing (or a session already running) still counts.
function isPauseStartDay(date) { const key = localDayKey(date); return getPausePeriods().some((p) => p.start === key); }
// Mark added to a saved session that was started while a pause was on: it never counts in streaks/stats.
function pauseMark() { return state.timer.startedInPause ? { inPause: true } : {}; }
// True if any day from this Monday up to today is paused (same week as getThisWeekMinutes).
function currentWeekTouchesPause() {
  const day = new Date(); day.setHours(0, 0, 0, 0);
  const daysSinceMonday = (day.getDay() + 6) % 7;
  for (let i = 0; i <= daysSinceMonday; i++) { const d = new Date(day); d.setDate(day.getDate() - i); if (isDayPaused(d)) return true; }
  return false;
}

// Called by the button inside the pause popup. The popup already explains what happens,
// so there is no extra confirmation; the popup stays open and shows the new state.
async function togglePause() {
  const periods = getPausePeriods().map((p) => ({ ...p }));
  const today = localDayKey(new Date());
  const yesterday = localDayKeyOffset(-1);
  const active = periods.length && periods[periods.length - 1].end === null ? periods[periods.length - 1] : null;
  if (!active) {
    const last = periods[periods.length - 1];
    // Pausing again the day after resuming simply continues the previous pause.
    // The pause starts today; study done before this click still counts (see isPauseStartDay).
    if (last && last.end && last.end >= yesterday) last.end = null;
    else periods.push({ start: today, end: null });
  } else {
    // Today counts again; the pause ends yesterday. Paused and resumed the same day: nothing to keep.
    if (active.start >= today) periods.pop();
    else active.end = yesterday;
  }
  state.settings.pausePeriods = sanitizePausePeriods(periods);
  renderAll();
  await persistState();
}

// Warning popup shown when a new study session starts while today is paused.
// Resolves to 'start' (start anyway), 'resume' (resume progress, then start) or 'cancel' (Esc counts as cancel).
function askPausedSessionStart() {
  const dialog = els.pauseStartDialog;
  if (!dialog || typeof dialog.showModal !== 'function') {
    return Promise.resolve(window.confirm(`${t('pauseStart_title')}\n\n${t('pauseStart_message')}`) ? 'start' : 'cancel');
  }
  if (dialog.open) return Promise.resolve('cancel');
  return new Promise((resolve) => {
    let done = false;
    const finish = (value) => { if (done) return; done = true; dialog.removeEventListener('click', onClick); resolve(value); };
    // Answer as soon as a button is clicked (the dialog's 'close' event can arrive a bit later),
    // so the timer starts right away; Esc still closes the dialog and counts as 'cancel'.
    const onClick = (event) => { const button = event.target.closest('button[value]'); if (button) finish(button.value); };
    dialog.returnValue = '';
    dialog.addEventListener('click', onClick);
    dialog.addEventListener('close', () => finish(dialog.returnValue || 'cancel'), { once: true });
    dialog.showModal();
  });
}

// Open the "Pause my progress" popup (explanation + Pause/Resume button).
function openPauseDialog() {
  if (!els.pauseDialog || typeof els.pauseDialog.showModal !== 'function' || els.pauseDialog.open) return;
  renderPause();
  els.pauseDialog.showModal();
}

// The topbar "Pause" button, the popup's status/dates/button, and the small "Paused" chips.
function renderPause() {
  if (!els.pauseToggleBtn) return;
  const active = getActivePause();
  const periods = getPausePeriods();
  const last = periods[periods.length - 1];
  if (els.pauseOpenBtn) {
    els.pauseOpenBtn.classList.toggle('is-paused', Boolean(active)); // orange while the pause is on
    els.pauseOpenBtn.setAttribute('aria-label', t('pause_openAria'));
    els.pauseOpenLabel.textContent = active ? t('pause_chip') : t('pause_open');
  }
  els.pauseDialog?.classList.toggle('is-paused', Boolean(active));
  els.pauseStatus.textContent = active ? t('pause_statusOn') : t('pause_statusOff');
  els.pauseToggleBtn.textContent = active ? t('pause_resume') : t('pause_start');
  els.pauseToggleBtn.setAttribute('aria-pressed', String(Boolean(active)));
  els.pauseToggleBtn.classList.toggle('btn-primary', !active);
  els.pauseToggleBtn.classList.toggle('btn-secondary', Boolean(active));
  let detail = t('pause_offDetail');
  if (active) detail = t('pause_since', { date: formatDate(active.start) });
  else if (last) detail += ' ' + (last.start === last.end ? t('pause_lastDay', { start: formatDate(last.start) }) : t('pause_last', { start: formatDate(last.start), end: formatDate(last.end) }));
  els.pauseDetail.textContent = detail;
  document.querySelectorAll('[data-pause-chip]').forEach((chip) => { chip.hidden = !active; });
}
function ensureAudioContext() { if (!audioContext) { const Ctx = window.AudioContext || window.webkitAudioContext; if (!Ctx) return; audioContext = new Ctx(); } if (audioContext && audioContext.state === 'suspended') audioContext.resume(); }
function playAlarm() { if (!state.settings.soundEnabled) return; try { ensureAudioContext(); if (!audioContext) return; const oscillator = audioContext.createOscillator(); const gain = audioContext.createGain(); oscillator.type = 'square'; oscillator.frequency.value = 880; gain.gain.value = 0.3; oscillator.connect(gain); gain.connect(audioContext.destination); const now = audioContext.currentTime; oscillator.start(now); oscillator.stop(now + 0.4); } catch (e) { console.warn('Could not play alarm sound', e); } }
function applyTheme() { let theme = state.settings.theme; if (theme === 'system') theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; document.documentElement.setAttribute('data-theme', theme); syncHeatmapHelper(theme); els.themeToggle.setAttribute('aria-label', `Theme: ${state.settings.theme}`); els.themeIcon.innerHTML = theme === 'dark' ? '<path d="M12 3v2M12 19v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M3 12h2M19 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke-linecap="round"/><circle cx="12" cy="12" r="4"></circle>' : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>'; }
// Heatmap caption: in the light theme busy days are DARKER tiles, in the dark theme they are LIGHTER.
// Switching the data-i18n key keeps the right sentence when the language changes too.
function syncHeatmapHelper(theme) {
  const helper = document.getElementById('heatmapHelper');
  if (!helper) return;
  helper.setAttribute('data-i18n', theme === 'dark' ? 'heatmap_helper_dark' : 'heatmap_helper');
  helper.textContent = t(helper.getAttribute('data-i18n'));
}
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
    timer: state.timer,
    updatedAt: new Date().toISOString()
  };
}


async function persistState() {
  // Never save/push while a signed-in account's data is still loading.
  if (currentUser && !stateReady) return;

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
function formatDateTime(value) { return new Date(value).toLocaleString(currentLocale(), { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }); }
function formatDate(value) { return new Date(`${value}T00:00:00`).toLocaleDateString(currentLocale(), { month: 'short', day: 'numeric' }); }
function formatDateISO(value) { return new Date(value).toISOString().slice(0, 10); }
function isToday(value) { return sameDay(new Date(value), new Date()); }
function sameDay(a, b) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
function clampNumber(value, min, max, fallback) { if (!Number.isFinite(value)) return fallback; return Math.min(max, Math.max(min, value)); }
function highlightPreset(minutes) { document.querySelectorAll('.preset-card').forEach((card) => card.classList.toggle('active', Number(card.dataset.minutes) === minutes)); }
function clearPresetHighlight() { document.querySelectorAll('.preset-card').forEach((card) => card.classList.remove('active')); }
function capitalize(value) { return value.charAt(0).toUpperCase() + value.slice(1); }
function translatePriority(priority) { return t(`priority_${priority}`); }
function escapeHtml(str) { return String(str).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char])); }
