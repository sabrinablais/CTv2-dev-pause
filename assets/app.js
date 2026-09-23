const DB_NAME = 'study-focus-pro-db';
const STORE_NAME = 'appState';

// --- Language / translations -----------------------------------------
function getInitialLanguage() {
  try {
    const saved = localStorage.getItem('ct_lang');
    if (saved === 'fr' || saved === 'en') return saved;
  } catch (e) { /* localStorage unavailable — fall back to default */ }
  return 'en';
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
    status_openingGoogle: 'Opening Google…',
    status_creatingAccount: 'Creating account…',
    status_signingIn: 'Signing in…',
    status_continuingGuest: 'Continuing as guest…',
    status_couldNotStartGuest: 'Could not start a guest session.',
    status_sendingReset: 'Sending reset link…',
    status_resetSent: 'Password reset link sent. Check your email.',
    status_syncing: 'Syncing…',
    status_synced: 'Synced.',
    status_syncFailed: 'Sync failed — check your connection.',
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
    account_guestWarning: "You're using a guest account — this data only lives on this device/browser. Add a permanent sign-in to keep it safe:",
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
    dashboard_heading: 'Pick a life area to get started',
    dashboard_subtitle: 'Each area keeps its own projects, tasks, goal and progress.',
    spheres_eyebrow: 'Life areas',
    spheres_heading: 'Your spheres',
    spheres_backHome: '← Dashboard',
    home_ecole_desc: 'Courses, homework and study time.',
    home_parascolaire_desc: 'Sports, clubs and commitments outside class.',
    home_personnel_desc: 'Personal projects and habits.',
    home_stats: '{n} projects · {minutes} min this week',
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
    goal_eyebrow: 'Weekly goal',
    goal_heading: 'Set a target',
    goal_targetLabel: 'Target minutes / week',
    goal_save: 'Save goal',
    goal_minLeft: '{n} min left',
    goal_complete: 'Goal complete',
    goal_keepGoing: 'Keep going to reach your weekly target.',
    goal_niceWork: 'Nice work — you reached this week’s goal.',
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
    weekly_helper: 'This graph updates from your saved session history.'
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
    status_openingGoogle: 'Ouverture de Google…',
    status_creatingAccount: 'Création du compte…',
    status_signingIn: 'Connexion en cours…',
    status_continuingGuest: 'Connexion en tant qu\u2019invité…',
    status_couldNotStartGuest: 'Impossible de démarrer une session invité.',
    status_sendingReset: 'Envoi du lien en cours…',
    status_resetSent: 'Lien envoyé. Vérifie ton courriel.',
    status_syncing: 'Synchronisation…',
    status_synced: 'Synchronisé.',
    status_syncFailed: 'Échec de synchronisation — vérifie ta connexion.',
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
    account_guestWarning: 'Tu utilises un compte invité — ces données ne vivent que sur cet appareil/navigateur. Ajoute une connexion permanente pour les protéger :',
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
    dashboard_heading: 'Choisis une sphère de vie pour commencer',
    dashboard_subtitle: 'Chaque sphère garde ses propres projets, tâches, objectif et progrès.',
    spheres_eyebrow: 'Sphères de vie',
    spheres_heading: 'Tes sphères',
    spheres_backHome: '← Tableau de bord',
    home_ecole_desc: 'Cours, devoirs et temps d\u2019étude.',
    home_parascolaire_desc: 'Sports, clubs et engagements en dehors des cours.',
    home_personnel_desc: 'Projets personnels et habitudes.',
    home_stats: '{n} projets · {minutes} min cette semaine',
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
    goal_eyebrow: 'Objectif hebdomadaire',
    goal_heading: 'Fixe un objectif',
    goal_targetLabel: 'Minutes cibles / semaine',
    goal_save: 'Enregistrer l\u2019objectif',
    goal_minLeft: '{n} min restantes',
    goal_complete: 'Objectif atteint',
    goal_keepGoing: 'Continue pour atteindre ton objectif hebdomadaire.',
    goal_niceWork: 'Bravo — tu as atteint ton objectif cette semaine.',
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
    weekly_helper: 'Ce graphique se met à jour à partir de ton historique de sessions enregistrées.'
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

// --- Sphere-specific wording --------------------------------------------
// Each life sphere uses its own vocabulary so "goal" in École isn't the
// same word/idea as "goal" in Parascolaire or Personnel.
const SPHERE_TERMS = {
  en: {
    ecole: {
      name: 'School', subtitle: 'Courses, homework and study time.',
      projectsEyebrow: 'Courses', projectsHeading: 'Your courses',
      addProjectEyebrow: 'Add course', addProjectHeading: 'Create a new course',
      addProjectNameLabel: 'Course name', addProjectNamePlaceholder: 'Ex. Organic chemistry', addProjectSubmit: 'Create course',
      goalEyebrow: 'Study time', goalHeading: 'Weekly study goal', goalTargetLabel: 'Study minutes / week',
      tasksEyebrow: 'Homework', tasksHeading: 'Homework & assignments', taskLabel: 'Assignment', taskPlaceholder: 'Ex. Finish chapter 5 review questions', addTask: 'Add assignment'
    },
    parascolaire: {
      name: 'Extracurricular', subtitle: 'Sports, clubs and commitments outside class.',
      projectsEyebrow: 'Activities', projectsHeading: 'Your activities',
      addProjectEyebrow: 'Add activity', addProjectHeading: 'Create a new activity',
      addProjectNameLabel: 'Activity name', addProjectNamePlaceholder: 'Ex. Volleyball team', addProjectSubmit: 'Create activity',
      goalEyebrow: 'Commitment', goalHeading: 'Weekly commitment goal', goalTargetLabel: 'Activity minutes / week',
      tasksEyebrow: 'To-dos', tasksHeading: 'Activity to-dos', taskLabel: 'To-do', taskPlaceholder: 'Ex. Book the gym', addTask: 'Add to-do'
    },
    personnel: {
      name: 'Personal', subtitle: 'Personal projects and habits.',
      projectsEyebrow: 'Projects', projectsHeading: 'Your personal projects',
      addProjectEyebrow: 'Add project', addProjectHeading: 'Create a new personal project',
      addProjectNameLabel: 'Project name', addProjectNamePlaceholder: 'Ex. Learn guitar', addProjectSubmit: 'Create project',
      goalEyebrow: 'Well-being', goalHeading: 'Weekly personal goal', goalTargetLabel: 'Minutes / week',
      tasksEyebrow: 'Tasks', tasksHeading: 'Personal tasks', taskLabel: 'Task', taskPlaceholder: 'Ex. Read 20 pages', addTask: 'Add task'
    }
  },
  fr: {
    ecole: {
      name: 'École', subtitle: 'Cours, devoirs et temps d\u2019étude.',
      projectsEyebrow: 'Cours', projectsHeading: 'Tes cours',
      addProjectEyebrow: 'Ajouter un cours', addProjectHeading: 'Créer un nouveau cours',
      addProjectNameLabel: 'Nom du cours', addProjectNamePlaceholder: 'Ex. Chimie organique', addProjectSubmit: 'Créer le cours',
      goalEyebrow: 'Temps d\u2019étude', goalHeading: 'Objectif d\u2019étude hebdomadaire', goalTargetLabel: 'Minutes d\u2019étude / semaine',
      tasksEyebrow: 'Devoirs', tasksHeading: 'Devoirs et travaux', taskLabel: 'Devoir', taskPlaceholder: 'Ex. Terminer les questions du chapitre 5', addTask: 'Ajouter un devoir'
    },
    parascolaire: {
      name: 'Parascolaire', subtitle: 'Sports, clubs et engagements en dehors des cours.',
      projectsEyebrow: 'Activités', projectsHeading: 'Tes activités',
      addProjectEyebrow: 'Ajouter une activité', addProjectHeading: 'Créer une nouvelle activité',
      addProjectNameLabel: 'Nom de l\u2019activité', addProjectNamePlaceholder: 'Ex. Équipe de volleyball', addProjectSubmit: 'Créer l\u2019activité',
      goalEyebrow: 'Engagement', goalHeading: 'Objectif d\u2019engagement hebdomadaire', goalTargetLabel: 'Minutes d\u2019activité / semaine',
      tasksEyebrow: 'À faire', tasksHeading: 'À faire pour l\u2019activité', taskLabel: 'Tâche', taskPlaceholder: 'Ex. Réserver le gymnase', addTask: 'Ajouter une tâche'
    },
    personnel: {
      name: 'Personnelle', subtitle: 'Projets personnels et habitudes.',
      projectsEyebrow: 'Projets', projectsHeading: 'Tes projets personnels',
      addProjectEyebrow: 'Ajouter un projet', addProjectHeading: 'Créer un nouveau projet personnel',
      addProjectNameLabel: 'Nom du projet', addProjectNamePlaceholder: 'Ex. Apprendre la guitare', addProjectSubmit: 'Créer le projet',
      goalEyebrow: 'Bien-être', goalHeading: 'Objectif personnel hebdomadaire', goalTargetLabel: 'Minutes / semaine',
      tasksEyebrow: 'Tâches', tasksHeading: 'Tâches personnelles', taskLabel: 'Tâche', taskPlaceholder: 'Ex. Lire 20 pages', addTask: 'Ajouter une tâche'
    }
  }
};
function sphereTerms(sphere) {
  const lang = (state && state.settings && state.settings.language) || 'en';
  const dict = SPHERE_TERMS[lang] || SPHERE_TERMS.en;
  return dict[sphere] || dict.ecole;
}

function t(key, vars) {
  const lang = (state && state.settings && state.settings.language) || 'en';
  const dict = I18N[lang] || I18N.en;
  let text = dict[key] ?? I18N.en[key] ?? key;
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
}

async function setLanguage(lang) {
  if (lang !== 'en' && lang !== 'fr') return;
  state.settings.language = lang;
  try { localStorage.setItem('ct_lang', lang); } catch (e) { /* ignore */ }
  applyStaticTranslations();
  applySphereTerms();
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

function createDefaultProject(name, color, category) {
  return { id: crypto.randomUUID(), name, color, category: PROJECT_CATEGORIES.includes(category) ? category : 'ecole', tasks: [] };
}
const PROJECT_CATEGORIES = ['ecole', 'parascolaire', 'personnel'];
const DEFAULT_GOAL_BY_SPHERE = { ecole: 300, parascolaire: 150, personnel: 150 };
// Migrates the old single global weeklyGoalMinutes into a per-sphere goal,
// and makes sure every sphere always has a valid numeric target.
function sanitizeGoalBySphere(rawGoals, legacyGoalMinutes) {
  const legacy = Number.isFinite(Number(legacyGoalMinutes)) ? clampNumber(Number(legacyGoalMinutes), 30, 5000, 300) : null;
  const source = rawGoals && typeof rawGoals === 'object' ? rawGoals : {};
  const next = {};
  PROJECT_CATEGORIES.forEach((sphere) => {
    const value = Number(source[sphere]);
    next[sphere] = Number.isFinite(value) ? clampNumber(value, 30, 5000, DEFAULT_GOAL_BY_SPHERE[sphere]) : (legacy ?? DEFAULT_GOAL_BY_SPHERE[sphere]);
  });
  return next;
}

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
      weeklyGoalBySphere: { ecole: 300, parascolaire: 150, personnel: 150 },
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
      expectedEndAt: null
    }
  };
}

const state = createDefaultState();
let dbPromise = null;
let intervalId = null;
let audioContext = null;
// Which life sphere the user is currently viewing. null = the home/hub screen.
let currentSphere = null;

const els = {
  sidebar: document.getElementById('sidebar'), sidebarToggle: document.getElementById('sidebarToggle'), themeToggle: document.getElementById('themeToggle'), themeIcon: document.getElementById('themeIcon'),
  projectList: document.getElementById('projectList'), projectForm: document.getElementById('projectForm'), projectName: document.getElementById('projectName'), projectColor: document.getElementById('projectColor'),
  homeView: document.getElementById('homeView'), sphereView: document.getElementById('sphereView'), sphereBackBtn: document.getElementById('sphereBackBtn'), sphereHomeBtn: document.getElementById('sphereHomeBtn'), sphereNav: document.getElementById('sphereNav'),
  sphereEyebrow: document.getElementById('sphereEyebrow'), sphereTitle: document.getElementById('sphereTitle'), sphereSubtitle: document.getElementById('sphereSubtitle'),
  projectsEyebrow: document.getElementById('projectsEyebrow'), projectsHeading: document.getElementById('projectsHeading'),
  addProjectEyebrow: document.getElementById('addProjectEyebrow'), addProjectHeading: document.getElementById('addProjectHeading'), addProjectNameLabel: document.getElementById('addProjectNameLabel'), addProjectSubmit: document.getElementById('addProjectSubmit'),
  goalEyebrow: document.getElementById('goalEyebrow'), goalHeading: document.getElementById('goalHeading'), goalTargetLabel: document.getElementById('goalTargetLabel'),
  tasksEyebrow: document.getElementById('tasksEyebrow'), tasksHeading: document.getElementById('tasksHeading'), taskTitleLabel: document.getElementById('taskTitleLabel'), tasksAddBtn: document.getElementById('tasksAddBtn'),
  homeStatsEcole: document.getElementById('homeStatsEcole'), homeStatsParascolaire: document.getElementById('homeStatsParascolaire'), homeStatsPersonnel: document.getElementById('homeStatsPersonnel'),
  exportBtn: document.getElementById('exportBtn'), importInput: document.getElementById('importInput'), resetDataBtn: document.getElementById('resetDataBtn'),
  activeProjectTitle: document.getElementById('activeProjectTitle'), modeChip: document.getElementById('modeChip'), timeDisplay: document.getElementById('timeDisplay'), timerMessage: document.getElementById('timerMessage'), timerRing: document.getElementById('timerRing'),
  focusModeBtn: document.getElementById('focusModeBtn'), focusExitBtn: document.getElementById('focusExitBtn'), focusOverlay: document.getElementById('focusOverlay'), focusProjectTitle: document.getElementById('focusProjectTitle'), focusTimeDisplay: document.getElementById('focusTimeDisplay'), focusMessage: document.getElementById('focusMessage'), focusStartPauseBtn: document.getElementById('focusStartPauseBtn'), focusResetBtn: document.getElementById('focusResetBtn'), focusTimerRing: document.getElementById('focusTimerRing'),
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
  backToSignInBtn: document.getElementById('backToSignInBtn'),  guestUpgrade: document.getElementById('guestUpgrade'), upgradeGoogleBtn: document.getElementById('upgradeGoogleBtn'), upgradeEmailForm: document.getElementById('upgradeEmailForm'), upgradeEmailInput: document.getElementById('upgradeEmailInput'), upgradePasswordInput: document.getElementById('upgradePasswordInput'), upgradeEmailBtn: document.getElementById('upgradeEmailBtn'),
  langToggleBtn: document.getElementById('langToggleBtn'), langToggleBtnAuth: document.getElementById('langToggleBtnAuth')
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
  state.settings.weeklyGoalBySphere = sanitizeGoalBySphere(state.settings.weeklyGoalBySphere, state.settings.weeklyGoalMinutes);
  delete state.settings.weeklyGoalMinutes;
  if (!state.timer.activeProjectId && state.projects[0]) state.timer.activeProjectId = state.projects[0].id;
  if (!['dark', 'light'].includes(state.settings.theme)) state.settings.theme = 'dark';

  recoverRunningTimer();
  bindEvents();
  applyTheme();
  applyStaticTranslations();
  initTabs();
  currentSphere = null;
  updateSphereView();
  renderAll();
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
    const [remoteSnap, localSaved] = await Promise.all([
      firestore.collection('userStates').doc(user.uid).get(),
      loadState(activeStateKey)
    ]);

    // A newer sign-in/sign-out happened while this was loading — the result
    // belongs to an account that's no longer active, so discard it.
    if (myGeneration !== authGeneration) return;

    if (remoteSnap.exists) {
      const remoteData = remoteSnap.data();
      // The local copy can be more recent than Firestore if the debounced
      // cloud push (schedulePush, ~1.5s) hadn't fired yet — e.g. the person
      // reloaded right after starting a timer. Compare timestamps and keep
      // whichever is actually newer instead of always trusting the cloud.
      const remoteTime = remoteData?.updatedAt ? Date.parse(remoteData.updatedAt) : 0;
      const localTime = localSaved?.updatedAt ? Date.parse(localSaved.updatedAt) : 0;
      const useLocal = localSaved && localTime > remoteTime;

      suppressNextPush = !useLocal;

      replaceState(
        buildSanitizedState(
          useLocal ? localSaved : remoteData
        )
      );

      recoverRunningTimer();
      renderAll();

      await saveState(
        getPersistableState(),
        activeStateKey
      );

      if (useLocal) {
        await pushRemoteState();
      }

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
  els.authStatus.textContent = t('status_creatingAccount');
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
      t('status_signingIn');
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
  els.authStatus.textContent = t('status_continuingGuest');
  try {
    await auth.signInAnonymously();
    els.authStatus.textContent = '';
  } catch (error) {
    console.error('Anonymous sign-in failed:', error);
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
        t('status_synced');
    }

  } catch (error) {
    console.error(
      'Cloud push failed:',
      error
    );

    if (els.syncStatus) {
      els.syncStatus.textContent =
        t('status_syncFailed');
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
  document.querySelectorAll('[data-sphere-nav]').forEach((el) => {
    el.addEventListener('click', () => goSphere(el.dataset.sphereNav));
    if (el.tagName !== 'BUTTON') {
      el.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); goSphere(el.dataset.sphereNav); } });
    }
  });
  els.sphereBackBtn?.addEventListener('click', () => goHome());
  els.sphereHomeBtn?.addEventListener('click', () => goHome());
  els.langToggleBtn?.addEventListener('click', () => setLanguage(state.settings.language === 'fr' ? 'en' : 'fr'));
  els.langToggleBtnAuth?.addEventListener('click', () => setLanguage(state.settings.language === 'fr' ? 'en' : 'fr'));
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
    if (!currentSphere) return;
    const name = els.projectName.value.trim();
    if (!name) return;
    const project = createDefaultProject(name, els.projectColor.value, currentSphere);
    state.projects.unshift(project);
    state.timer.activeProjectId = project.id;
    els.projectForm.reset();
    renderAll();
    await persistState();
  });
  els.taskForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const activeProject = getActiveProject();
    if (!activeProject) return alert(t('alert_selectOrCreateProject'));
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
    if (!currentSphere) return;
    state.settings.weeklyGoalBySphere[currentSphere] = clampNumber(Number(els.goalMinutesInput.value), 30, 5000, DEFAULT_GOAL_BY_SPHERE[currentSphere]);
    renderGoal();
    await persistState();
  });
  els.startPauseBtn.addEventListener('click', async () => {
    if (!state.timer.isBreak && !getActiveProject()) return alert(t('alert_selectProjectFirst'));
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
  // A different account's data just replaced what's in memory — always land on
  // the sphere hub rather than risk showing a sphere with mismatched data.
  currentSphere = null;
  updateSphereView();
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
  next.settings.weeklyGoalBySphere = sanitizeGoalBySphere(next.settings.weeklyGoalBySphere, next.settings.weeklyGoalMinutes);
  delete next.settings.weeklyGoalMinutes;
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
  renderHome(); renderProjects(); renderTimer(); renderStats(); renderHeatmapAndStreaks(); renderGoal(); renderTasks(); renderDeadlines(); renderSessions(); renderWeeklyChart();
  if (els.soundToggle) els.soundToggle.checked = state.settings.soundEnabled !== false;
  if (els.goalMinutesInput && currentSphere) els.goalMinutesInput.value = state.settings.weeklyGoalBySphere[currentSphere];
}

function renderProjects() {
  if (!els.projectList) return;
  if (!currentSphere) { els.projectList.innerHTML = ''; return; }
  const projects = getSphereProjects(currentSphere);
  if (!projects.length) { els.projectList.innerHTML = `<div class="empty-state">${t('projects_groupEmpty')}</div>`; return; }
  els.projectList.innerHTML = projects.map((project) => {
    const total = getProjectTotalMinutes(project.id);
    const taskCount = project.tasks.length;
    const openTasks = project.tasks.filter((task) => !task.completed).length;
    return `<div class="project-item ${project.id === state.timer.activeProjectId ? 'active' : ''}"><button class="project-select" data-project-select="${project.id}" type="button" style="all:unset; cursor:pointer; flex:1; min-width:0;"><span class="project-meta"><span class="project-dot" style="background:${project.color};"></span><span class="project-text"><span class="project-name">${escapeHtml(project.name)}</span><span class="project-minutes">${t('projects_minutesLogged', { n: total, open: openTasks, total: taskCount })}</span></span></span></button><span class="project-actions"><button class="mini-btn" data-project-edit="${project.id}" type="button">${t('projects_edit')}</button><button class="mini-btn" data-project-delete="${project.id}" type="button">${t('projects_delete')}</button></span></div>`;
  }).join('');
  els.projectList.querySelectorAll('[data-project-select]').forEach((button) => button.addEventListener('click', async () => { state.timer.activeProjectId = button.dataset.projectSelect; renderAll(); await persistState(); }));
  els.projectList.querySelectorAll('[data-project-edit]').forEach((button) => button.addEventListener('click', async () => { const project = state.projects.find((item) => item.id === button.dataset.projectEdit); if (!project) return; const nextName = prompt(t('projects_renamePrompt'), project.name)?.trim(); if (!nextName) return; project.name = nextName; renderAll(); await persistState(); }));
  els.projectList.querySelectorAll('[data-project-delete]').forEach((button) => button.addEventListener('click', async () => {
    const projectId = button.dataset.projectDelete;
    const project = state.projects.find((item) => item.id === projectId);
    if (!project) return;
    if (!confirm(t('projects_deleteConfirm', { name: project.name }))) return;
    state.projects = state.projects.filter((item) => item.id !== projectId);
    state.sessions = state.sessions.filter((session) => session.projectId !== projectId);
    if (state.timer.activeProjectId === projectId) state.timer.activeProjectId = getSphereProjects(currentSphere)[0]?.id ?? null;
    renderAll(); await persistState();
  }));
}

// --- Sphere helpers -------------------------------------------------
function getSphereProjects(sphere) { return state.projects.filter((project) => (project.category || 'ecole') === sphere); }
function getSphereProjectIds(sphere) { return new Set(getSphereProjects(sphere).map((project) => project.id)); }
function getSphereSessions(sphere) { if (!sphere) return []; const ids = getSphereProjectIds(sphere); return state.sessions.filter((session) => ids.has(session.projectId)); }
function getSphereMinutesThisWeek(sphere) {
  const now = new Date();
  const day = now.getDay();
  const diffToMonday = (day + 6) % 7;
  const monday = new Date(now); monday.setHours(0, 0, 0, 0); monday.setDate(now.getDate() - diffToMonday);
  return getSphereSessions(sphere).filter((session) => new Date(session.completedAt) >= monday).reduce((sum, session) => sum + session.minutes, 0);
}

function goHome() {
  currentSphere = null;
  updateSphereView();
  renderAll();
}

function goSphere(sphere) {
  if (!PROJECT_CATEGORIES.includes(sphere)) return;
  currentSphere = sphere;
  const sphereProjects = getSphereProjects(sphere);
  if (!state.timer.activeProjectId || !sphereProjects.find((project) => project.id === state.timer.activeProjectId)) {
    state.timer.activeProjectId = sphereProjects[0]?.id ?? null;
  }
  updateSphereView();
  renderAll();
}

function updateSphereView() {
  if (els.homeView) els.homeView.hidden = Boolean(currentSphere);
  if (els.sphereView) els.sphereView.hidden = !currentSphere;
  document.querySelectorAll('[data-sphere-nav]').forEach((btn) => btn.classList.toggle('active', btn.dataset.sphereNav === currentSphere));
  applySphereTerms();
  if (els.sidebar) els.sidebar.classList.remove('open');
}

function applySphereTerms() {
  if (!currentSphere) return;
  const terms = sphereTerms(currentSphere);
  if (els.sphereEyebrow) els.sphereEyebrow.textContent = t('spheres_eyebrow');
  if (els.sphereTitle) els.sphereTitle.textContent = terms.name;
  if (els.sphereSubtitle) els.sphereSubtitle.textContent = terms.subtitle;
  if (els.projectsEyebrow) els.projectsEyebrow.textContent = terms.projectsEyebrow;
  if (els.projectsHeading) els.projectsHeading.textContent = terms.projectsHeading;
  if (els.addProjectEyebrow) els.addProjectEyebrow.textContent = terms.addProjectEyebrow;
  if (els.addProjectHeading) els.addProjectHeading.textContent = terms.addProjectHeading;
  if (els.addProjectNameLabel) els.addProjectNameLabel.textContent = terms.addProjectNameLabel;
  if (els.projectName) els.projectName.setAttribute('placeholder', terms.addProjectNamePlaceholder);
  if (els.addProjectSubmit) els.addProjectSubmit.textContent = terms.addProjectSubmit;
  if (els.goalEyebrow) els.goalEyebrow.textContent = terms.goalEyebrow;
  if (els.goalHeading) els.goalHeading.textContent = terms.goalHeading;
  if (els.goalTargetLabel) els.goalTargetLabel.textContent = terms.goalTargetLabel;
  if (els.tasksEyebrow) els.tasksEyebrow.textContent = terms.tasksEyebrow;
  if (els.tasksHeading) els.tasksHeading.textContent = terms.tasksHeading;
  if (els.taskTitleLabel) els.taskTitleLabel.textContent = terms.taskLabel;
  if (els.taskTitleInput) els.taskTitleInput.setAttribute('placeholder', terms.taskPlaceholder);
  if (els.tasksAddBtn) els.tasksAddBtn.textContent = terms.addTask;
}

function renderHome() {
  if (!els.homeView) return;
  const statEl = { ecole: els.homeStatsEcole, parascolaire: els.homeStatsParascolaire, personnel: els.homeStatsPersonnel };
  PROJECT_CATEGORIES.forEach((sphere) => {
    const el = statEl[sphere];
    if (!el) return;
    const projectCount = getSphereProjects(sphere).length;
    const minutes = getSphereMinutesThisWeek(sphere);
    el.textContent = t('home_stats', { n: projectCount, minutes });
  });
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
  els.focusProjectTitle.textContent = els.activeProjectTitle.textContent;
  els.focusTimeDisplay.textContent = els.timeDisplay.textContent;
  els.focusMessage.textContent = els.timerMessage.textContent;
  els.focusStartPauseBtn.textContent = els.startPauseBtn.textContent;
  els.focusTimerRing.style.setProperty('--progress', progress.toFixed(2));
  els.focusTimerRing.style.background = `radial-gradient(closest-side, var(--color-surface) 74%, transparent 75% 100%), conic-gradient(var(--color-primary) ${progress.toFixed(2)}%, color-mix(in srgb, var(--color-text) 10%, transparent) 0)`;
}

function renderStats() {
  if (!currentSphere) return;
  const sphereSessions = getSphereSessions(currentSphere);
  const todaySessions = sphereSessions.filter((session) => isToday(session.completedAt));
  const totalMinutes = todaySessions.reduce((sum, session) => sum + session.minutes, 0);
  const activeProject = getActiveProject();
  const activeMinutes = activeProject ? todaySessions.filter((session) => session.projectId === activeProject.id).reduce((sum, session) => sum + session.minutes, 0) : 0;
  els.todayMinutes.textContent = totalMinutes;
  els.todaySessions.textContent = todaySessions.length;
  els.activeProjectMinutes.textContent = `${activeMinutes}m`;
  els.breakLength.textContent = `${state.settings.breakMinutes}m`;
  const totals = getSphereProjects(currentSphere).map((project) => ({ ...project, minutes: todaySessions.filter((session) => session.projectId === project.id).reduce((sum, session) => sum + session.minutes, 0) })).sort((a, b) => b.minutes - a.minutes);
  if (!totals.length) return els.breakdownList.innerHTML = `<div class="empty-state">${t('breakdown_empty')}</div>`;
  const max = Math.max(...totals.map((project) => project.minutes), 1);
  els.breakdownList.innerHTML = totals.map((project) => `<div class="breakdown-row"><div class="breakdown-header" style="display:flex; justify-content:space-between; gap:1rem; align-items:center;"><span style="display:flex; align-items:center; gap:0.6rem; min-width:0;"><span class="project-dot" style="background:${project.color};"></span><span class="breakdown-name">${escapeHtml(project.name)}</span></span><span class="breakdown-minutes">${project.minutes} min</span></div><div class="breakdown-bar"><div class="breakdown-fill" style="width:${(project.minutes / max) * 100}%; background:${project.color};"></div></div></div>`).join('');
}

function renderHeatmapAndStreaks() {
  if (!currentSphere) return;
  const daily = getDailyTotals(30);
  const values = daily.map((day) => day.total);
  const max = Math.max(...values, 1);
  const activeDays = daily.filter((day) => day.total > 0).length;
  const { current, best } = getStreaks();
  els.currentStreak.textContent = tPlural('streak_days', current);
  els.bestStreak.textContent = tPlural('streak_days', best);
  els.activeDays30.textContent = t('streak_active', { n: activeDays });
  els.heatmap.innerHTML = daily.map(({ date, total }) => {
    const level = total === 0 ? 0 : total < max * 0.25 ? 1 : total < max * 0.5 ? 2 : total < max * 0.75 ? 3 : 4;
    return `<div class="heatmap-cell heatmap-level-${level}" title="${formatDateISO(date)} · ${total} minutes"><span>${date.getDate()}</span></div>`;
  }).join('');
}

function renderGoal() {
  if (!currentSphere) return;
  const goal = clampNumber(Number(state.settings.weeklyGoalBySphere[currentSphere]), 30, 5000, DEFAULT_GOAL_BY_SPHERE[currentSphere]);
  const progressMinutes = getThisWeekMinutes();
  const percent = Math.min(100, Math.round((progressMinutes / goal) * 100));
  const remaining = Math.max(0, goal - progressMinutes);
  els.goalRing.style.setProperty('--goal-progress', percent);
  els.goalProgressPercent.textContent = `${percent}%`;
  els.goalProgressLabel.textContent = `${progressMinutes} / ${goal} min`;
  els.goalRemaining.textContent = remaining > 0 ? t('goal_minLeft', { n: remaining }) : t('goal_complete');
  els.goalMessage.textContent = remaining > 0 ? t('goal_keepGoing') : t('goal_niceWork');
}

function renderTasks() {
  const activeProject = getActiveProject();
  if (!activeProject) { els.taskProjectMeta.innerHTML = `<div class="empty-state">${t('tasks_selectProject')}</div>`; els.taskList.innerHTML = ''; return; }
  const openTasks = activeProject.tasks.filter((task) => !task.completed).length;
  els.taskProjectMeta.innerHTML = `<div style="display:flex; align-items:center; gap:0.75rem; flex-wrap:wrap;"><span class="project-dot" style="background:${activeProject.color};"></span><strong>${escapeHtml(activeProject.name)}</strong><span class="task-project-chip">${t('tasks_openTotal', { open: openTasks, total: activeProject.tasks.length })}</span></div>`;
  if (!activeProject.tasks.length) return els.taskList.innerHTML = `<div class="empty-state">${t('tasks_noTasks')}</div>`;
  const tasks = activeProject.tasks.slice().sort((a, b) => Number(a.completed) - Number(b.completed) || compareDueDates(a.dueDate, b.dueDate));
  els.taskList.innerHTML = tasks.map((task) => `<article class="task-card ${task.completed ? 'completed' : ''}"><button class="task-check ${task.completed ? 'is-complete' : ''}" data-task-toggle="${task.id}" type="button" aria-label="${task.completed ? t('tasks_markIncomplete') : t('tasks_markComplete')}"></button><div class="task-main"><div class="task-topline"><span class="task-title">${escapeHtml(task.title)}</span><span class="priority-chip ${task.priority}">${translatePriority(task.priority)}</span></div><div class="task-meta">${formatTaskMeta(task)}</div></div><div class="task-actions"><button class="mini-btn" data-task-edit="${task.id}" type="button">${t('projects_edit')}</button><button class="mini-btn warn" data-task-delete="${task.id}" type="button">${t('projects_delete')}</button></div></article>`).join('');
  els.taskList.querySelectorAll('[data-task-toggle]').forEach((button) => button.addEventListener('click', async () => { const task = activeProject.tasks.find((item) => item.id === button.dataset.taskToggle); if (!task) return; task.completed = !task.completed; renderAll(); await persistState(); }));
  els.taskList.querySelectorAll('[data-task-delete]').forEach((button) => button.addEventListener('click', async () => { activeProject.tasks = activeProject.tasks.filter((task) => task.id !== button.dataset.taskDelete); renderAll(); await persistState(); }));
  els.taskList.querySelectorAll('[data-task-edit]').forEach((button) => button.addEventListener('click', async () => { const task = activeProject.tasks.find((item) => item.id === button.dataset.taskEdit); if (!task) return; const nextTitle = prompt(t('tasks_renamePrompt'), task.title)?.trim(); if (!nextTitle) return; task.title = nextTitle; const nextDueDate = prompt(t('tasks_editDeadlinePrompt'), task.dueDate || '')?.trim(); task.dueDate = nextDueDate || null; const nextPriority = prompt(t('tasks_editPriorityPrompt'), task.priority)?.trim().toLowerCase(); if (['low', 'medium', 'high'].includes(nextPriority)) task.priority = nextPriority; renderAll(); await persistState(); }));
}

function renderDeadlines() {
  if (!currentSphere) return;
  const upcoming = getAllUpcomingTasks();
  if (!upcoming.length) return els.deadlineList.innerHTML = `<div class="empty-state">${t('deadlines_empty')}</div>`;
  els.deadlineList.innerHTML = upcoming.slice(0, 8).map(({ project, task }) => { const deadline = getDeadlineDescriptor(task.dueDate); return `<article class="deadline-card"><span class="deadline-dot" style="background:${project.color};"></span><div class="deadline-main"><div class="deadline-topline"><span class="deadline-project">${escapeHtml(task.title)}</span><span class="priority-chip ${task.priority}">${translatePriority(task.priority)}</span></div><div class="deadline-meta">${t('deadline_meta', { name: escapeHtml(project.name), date: formatDate(task.dueDate) })}</div></div><div class="deadline-days ${deadline.className}">${deadline.label}</div></article>`; }).join('');
}

function renderSessions() {
  if (!currentSphere) return;
  const sessions = getSphereSessions(currentSphere);
  if (!sessions.length) return els.sessionList.innerHTML = `<div class="empty-state">${t('history_empty')}</div>`;
  els.sessionList.innerHTML = sessions.slice().sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt)).slice(0, 18).map((session) => `<article class="session-item"><span class="session-dot" style="background:${session.color};"></span><div><div class="session-title">${escapeHtml(session.projectName)}</div><div class="session-date">${formatDateTime(session.completedAt)}</div></div><div style="text-align:right;"><div class="session-title">${session.minutes}m</div><div class="session-time">${t('history_focusLabel')}</div></div></article>`).join('');
}

function renderWeeklyChart() {
  if (!currentSphere) return;
  const sessions = getSphereSessions(currentSphere);
  const days = Array.from({ length: 7 }, (_, offset) => { const date = new Date(); date.setHours(0,0,0,0); date.setDate(date.getDate() - (6 - offset)); return date; });
  const totals = days.map((date) => ({ date, total: sessions.filter((session) => sameDay(new Date(session.completedAt), date)).reduce((sum, session) => sum + session.minutes, 0) }));
  const max = Math.max(...totals.map((item) => item.total), 1);
  els.weeklyChart.innerHTML = totals.map(({ date, total }) => `<div class="day-column"><div class="day-minutes">${total}m</div><div class="day-bar-wrap"><div class="day-bar" style="height:${Math.max(8, (total / max) * 180)}px;"></div></div><div class="day-label">${date.toLocaleDateString(currentLocale(), { weekday: 'short' })}</div></div>`).join('');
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
  if (remaining <= 0) { state.timer.isRunning = false; state.timer.remainingSeconds = state.timer.isBreak ? state.settings.breakMinutes * 60 : state.settings.focusMinutes * 60; state.timer.startedAt = null; state.timer.expectedEndAt = null; }
  else state.timer.remainingSeconds = remaining;
}
function getActiveProject() { return state.projects.find((project) => project.id === state.timer.activeProjectId) ?? null; }
function getProjectTotalMinutes(projectId) { return state.sessions.filter((session) => session.projectId === projectId).reduce((sum, session) => sum + session.minutes, 0); }
function getAllUpcomingTasks() { return getSphereProjects(currentSphere || 'ecole').flatMap((project) => project.tasks.filter((task) => task.dueDate && !task.completed).map((task) => ({ project, task }))).sort((a, b) => compareDueDates(a.task.dueDate, b.task.dueDate)); }
function compareDueDates(a, b) { if (!a && !b) return 0; if (!a) return 1; if (!b) return -1; return new Date(`${a}T00:00:00`).getTime() - new Date(`${b}T00:00:00`).getTime(); }
function formatTaskMeta(task) { const parts = [task.completed ? t('tasks_completed') : t('tasks_open')]; if (task.dueDate) { const descriptor = getDeadlineDescriptor(task.dueDate); parts.push(t('tasks_due', { date: formatDate(task.dueDate) })); parts.push(descriptor.label); } else parts.push(t('tasks_noDeadline')); return parts.join(' · '); }
function getDeadlineDescriptor(dateString) { const today = new Date(); today.setHours(0,0,0,0); const due = new Date(`${dateString}T00:00:00`); due.setHours(0,0,0,0); const diffDays = Math.round((due.getTime() - today.getTime()) / 86400000); if (diffDays < 0) return { label: tPlural('deadline_late', Math.abs(diffDays)), className: 'overdue' }; if (diffDays === 0) return { label: t('deadline_today'), className: 'today' }; if (diffDays === 1) return { label: t('deadline_oneDayLeft'), className: 'soon' }; return { label: t('deadline_daysLeft', { n: diffDays }), className: diffDays <= 3 ? 'soon' : '' }; }
function getDailyTotals(daysBack) {
  const sessions = getSphereSessions(currentSphere);
  return Array.from({ length: daysBack }, (_, index) => {
    const date = new Date(); date.setHours(0,0,0,0); date.setDate(date.getDate() - (daysBack - 1 - index));
    const total = sessions.filter((session) => sameDay(new Date(session.completedAt), date)).reduce((sum, session) => sum + session.minutes, 0);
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
  return getSphereSessions(currentSphere).filter((session) => new Date(session.completedAt) >= monday).reduce((sum, session) => sum + session.minutes, 0);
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
    timer: state.timer,
    updatedAt: new Date().toISOString()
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
