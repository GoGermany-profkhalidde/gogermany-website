import { useEffect, useRef, useState } from 'react';
import { AdminFolderScreen, type AdminFolderTab } from './components/AdminFolderScreen';
import { AuthModal } from './components/AuthModal';
import { CatalogScreen } from './components/CatalogScreen';
import { FooterVisitorBar } from './components/FooterVisitorBar';
import { NotificationPopover } from './components/NotificationPopover';
import { WelcomeScreen } from './components/WelcomeScreen';
import { GrammatikView } from './components/exercises/GrammatikView';
import { HoerenView } from './components/exercises/HoerenView';
import { LesenTeil1View } from './components/exercises/LesenTeil1View';
import { LesenTeil2View } from './components/exercises/LesenTeil2View';
import { LesenTeil3View } from './components/exercises/LesenTeil3View';
import { ModelltestView } from './components/exercises/ModelltestView';
import { SchreibenView } from './components/exercises/SchreibenView';
import { Sprachbausteine1View } from './components/exercises/Sprachbausteine1View';
import { Sprachbausteine2View } from './components/exercises/Sprachbausteine2View';
import { SprechenView } from './components/exercises/SprechenView';
import { TippsView } from './components/exercises/TippsView';
import { INITIAL_NOTIFICATIONS } from './data/categories';
import { ALL_EXERCISES } from './data/exercises';
import type {
  AuthResponse,
  PublicVisitorSummary,
  UserProfile,
  WritingDraftEntry,
} from './types/account';
import type {
  ExamLevel,
  Exercise,
  ExerciseProgress,
  SiteNotification,
} from './types/exam';
import { recordWebsiteVisit, syncOwnProgress } from './utils/apiClient';
import { canAccessLevel, type CategoryFilter } from './utils/examLogic';

const PROGRESS_STORAGE_KEY = 'telc-pruefungen-progress-v1';
const NOTIF_STORAGE_KEY = 'telc-pruefungen-notifications-v1';

type ViewState =
  | { view: 'welcome' }
  | { view: 'catalog'; level: ExamLevel }
  | { view: 'exercise'; level: ExamLevel; exerciseId: string }
  | { view: 'admin' };

function isExamLevel(val: string | null): val is ExamLevel {
  return val === 'A1' || val === 'A2' || val === 'B1' || val === 'B2' || val === 'C1';
}

function getInitialRequestedLevel(): ExamLevel | null {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      return 'B2';
    }
    const levelParam = params.get('level');
    if (isExamLevel(levelParam)) {
      return levelParam;
    }
  }
  return null;
}

function getInitialView(): ViewState {
  const requested = getInitialRequestedLevel();
  if (requested && canAccessLevel(requested, false)) {
    return { view: 'catalog', level: requested };
  }
  return { view: 'welcome' };
}

export default function App() {
  const [route, setRoute] = useState<ViewState>(getInitialView);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('alle');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyExtra, setOnlyExtra] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  // In-memory auth session only (never stored in localStorage/sessionStorage)
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [serverDrafts, setServerDrafts] = useState<Record<string, WritingDraftEntry>>({});
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(() => {
    const requested = getInitialRequestedLevel();
    return Boolean(requested && !canAccessLevel(requested, false));
  });
  const [authModalTab, setAuthModalTab] = useState<'login' | 'register' | 'admin'>('login');
  const [pendingLevelNav, setPendingLevelNav] = useState<{
    level: ExamLevel;
    extraOnly: boolean;
  } | null>(() => {
    const requested = getInitialRequestedLevel();
    return requested && !canAccessLevel(requested, false)
      ? { level: requested, extraOnly: false }
      : null;
  });
  const [authPromptMessage, setAuthPromptMessage] = useState<string | null>(() => {
    const requested = getInitialRequestedLevel();
    return requested && !canAccessLevel(requested, false)
      ? `Für TELC ${requested} ist eine Anmeldung erforderlich. Niveau A1 steht weiterhin ohne Konto offen.`
      : null;
  });
  const [adminInitialTab, setAdminInitialTab] = useState<AdminFolderTab>('students');
  const [visitorSummary, setVisitorSummary] = useState<PublicVisitorSummary>({
    totalVisits: 0,
    uniqueVisitors: 0,
    todayVisits: 0,
  });
  const initialVisitRecordedRef = useRef(false);

  const [progressMap, setProgressMap] = useState<Record<string, ExerciseProgress>>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, ExerciseProgress>) : {};
    } catch {
      return {};
    }
  });

  const [notifications, setNotifications] = useState<SiteNotification[]>(() => {
    try {
      const raw = localStorage.getItem(NOTIF_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SiteNotification[]) : INITIAL_NOTIFICATIONS;
    } catch {
      return INITIAL_NOTIFICATIONS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progressMap));
    } catch {
      // ignore storage quota failures
    }
  }, [progressMap]);

  useEffect(() => {
    try {
      localStorage.setItem(NOTIF_STORAGE_KEY, JSON.stringify(notifications));
    } catch {
      // ignore storage quota failures
    }
  }, [notifications]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [route]);

  // Record initial website visit once per page load (guards StrictMode double-invoke)
  useEffect(() => {
    if (initialVisitRecordedRef.current) return;
    initialVisitRecordedRef.current = true;
    const initialLabel =
      route.view === 'catalog'
        ? `Katalog ${route.level}`
        : route.view === 'exercise'
        ? `Übung ${route.level}`
        : 'Startseite';
    void recordWebsiteVisit(initialLabel, authToken)
      .then((summary) => {
        setVisitorSummary({
          totalVisits: summary.totalVisits,
          uniqueVisitors: summary.uniqueVisitors,
          todayVisits: summary.todayVisits,
        });
      })
      .catch(() => {});
  }, []);

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleOpenVisitorDetails = () => {
    if (currentUser?.role === 'admin') {
      setAdminInitialTab('activity');
      setRoute({ view: 'admin' });
    } else {
      setPendingLevelNav(null);
      setAuthPromptMessage(null);
      setAuthModalTab('admin');
      setAuthModalOpen(true);
    }
  };

  const handleAuthenticated = (auth: AuthResponse) => {
    setAuthToken(auth.token);
    setCurrentUser(auth.user);
    const pending = pendingLevelNav;
    setPendingLevelNav(null);
    setAuthPromptMessage(null);

    if (auth.user.role === 'student') {
      const merged = { ...progressMap, ...(auth.progressMap ?? {}) };
      setProgressMap(merged);
      setServerDrafts(auth.writingDrafts ?? {});
      if (Object.keys(progressMap).length > 0) {
        void syncOwnProgress(auth.token, { progressMap: merged }).catch(() => {});
      }
      const nextLabel = pending
        ? `Katalog ${pending.level}`
        : route.view === 'catalog'
        ? `Katalog ${route.level}`
        : 'Startseite';
      // Link current session visit to signed-in student
      void recordWebsiteVisit(nextLabel, auth.token)
        .then((summary) => {
          setVisitorSummary({
            totalVisits: summary.totalVisits,
            uniqueVisitors: summary.uniqueVisitors,
            todayVisits: summary.todayVisits,
          });
        })
        .catch(() => {});

      if (pending) {
        setSelectedCategory('alle');
        setSearchQuery('');
        setOnlyExtra(pending.extraOnly);
        setRoute({ view: 'catalog', level: pending.level });
      }
    } else if (auth.user.role === 'admin') {
      if (pending && authModalTab !== 'admin') {
        setSelectedCategory('alle');
        setSearchQuery('');
        setOnlyExtra(pending.extraOnly);
        setRoute({ view: 'catalog', level: pending.level });
      } else {
        setAdminInitialTab(authModalTab === 'admin' ? 'activity' : 'students');
        setRoute({ view: 'admin' });
      }
    }
  };

  const handleLogout = () => {
    setAuthToken(null);
    setCurrentUser(null);
    setServerDrafts({});
    setPendingLevelNav(null);
    setAuthPromptMessage(null);
    if (
      route.view === 'admin' ||
      ((route.view === 'catalog' || route.view === 'exercise') &&
        !canAccessLevel(route.level, false))
    ) {
      setRoute({ view: 'welcome' });
    }
  };

  const promptAuthForLevel = (level: ExamLevel, extraOnly: boolean) => {
    setPendingLevelNav({ level, extraOnly });
    setAuthPromptMessage(
      `Für TELC ${level}${extraOnly ? ' (Extraübungen)' : ''} müssen Sie angemeldet sein. Bitte melden Sie sich an oder registrieren Sie sich kostenlos — Niveau A1 ist frei zugänglich.`
    );
    setAuthModalTab('login');
    setAuthModalOpen(true);
  };

  const handleSelectLevel = (level: ExamLevel, extraOnly = false) => {
    if (!canAccessLevel(level, Boolean(currentUser))) {
      promptAuthForLevel(level, extraOnly);
      return;
    }
    setSelectedCategory('alle');
    setSearchQuery('');
    setOnlyExtra(extraOnly);
    setRoute({ view: 'catalog', level });
  };

  const handleSelectExercise = (exercise: Exercise) => {
    if (!canAccessLevel(exercise.level, Boolean(currentUser))) {
      promptAuthForLevel(exercise.level, false);
      return;
    }
    setRoute({ view: 'exercise', level: exercise.level, exerciseId: exercise.id });
  };

  const handleSaveProgress = (
    exerciseId: string,
    score: number,
    maxScore: number
  ) => {
    const entry: ExerciseProgress = {
      exerciseId,
      completed: true,
      score,
      maxScore,
      lastUpdated: new Date().toISOString(),
    };
    setProgressMap((prev) => ({
      ...prev,
      [exerciseId]: entry,
    }));

    if (authToken && currentUser?.role === 'student') {
      void syncOwnProgress(authToken, {
        progressMap: { [exerciseId]: entry },
      }).catch(() => {
        // local progress remains preserved if network hiccups
      });
    }
  };

  const handleSaveWritingDraft = (exerciseId: string, text: string) => {
    if (authToken && currentUser?.role === 'student') {
      void syncOwnProgress(authToken, {
        writingDraft: { exerciseId, text },
      }).catch(() => {});
    }
  };

  const activeExercise =
    route.view === 'exercise'
      ? ALL_EXERCISES.find((e) => e.id === route.exerciseId)
      : undefined;

  return (
    <>
      <NotificationPopover
        open={notifOpen}
        notifications={notifications}
        onClose={() => setNotifOpen(false)}
        onMarkAllRead={handleMarkAllRead}
        onSelectLevel={(lvl) => handleSelectLevel(lvl, false)}
      />

      <AuthModal
        open={authModalOpen}
        initialTab={authModalTab}
        accessPrompt={authPromptMessage}
        localProgressMap={progressMap}
        onClose={() => {
          setAuthModalOpen(false);
          setPendingLevelNav(null);
          setAuthPromptMessage(null);
        }}
        onAuthenticated={handleAuthenticated}
      />

      {route.view === 'admin' &&
        authToken &&
        currentUser?.role === 'admin' && (
          <AdminFolderScreen
            token={authToken}
            adminEmail={currentUser.email}
            initialTab={adminInitialTab}
            onBackHome={() => setRoute({ view: 'welcome' })}
            onLogout={handleLogout}
          />
        )}

      {(route.view === 'welcome' ||
        ((route.view === 'catalog' || route.view === 'exercise') &&
          !canAccessLevel(route.level, Boolean(currentUser)))) && (
        <WelcomeScreen
          exercises={ALL_EXERCISES}
          progressMap={progressMap}
          unreadNotifications={unreadCount}
          currentUser={currentUser}
          visitorSummary={visitorSummary}
          onToggleNotifications={() => setNotifOpen((o) => !o)}
          onOpenAuth={() => {
            setPendingLevelNav(null);
            setAuthPromptMessage(null);
            setAuthModalTab('login');
            setAuthModalOpen(true);
          }}
          onOpenAdminFolder={() => {
            setAdminInitialTab('students');
            setRoute({ view: 'admin' });
          }}
          onOpenVisitorDetails={handleOpenVisitorDetails}
          onLogout={handleLogout}
          onSelectLevel={(lvl) => handleSelectLevel(lvl, false)}
          onSelectExtraLevel={(lvl) => handleSelectLevel(lvl, true)}
        />
      )}

      {route.view === 'catalog' &&
        canAccessLevel(route.level, Boolean(currentUser)) && (
          <CatalogScreen
            level={route.level}
            exercises={ALL_EXERCISES}
            progressMap={progressMap}
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
            onlyExtra={onlyExtra}
            currentUser={currentUser}
            visitorSummary={visitorSummary}
            onChangeLevel={(lvl) => handleSelectLevel(lvl, onlyExtra)}
            onChangeCategory={setSelectedCategory}
            onChangeSearch={setSearchQuery}
            onToggleOnlyExtra={setOnlyExtra}
            onSelectExercise={handleSelectExercise}
            onOpenAuth={() => {
              setPendingLevelNav(null);
              setAuthPromptMessage(null);
              setAuthModalTab('login');
              setAuthModalOpen(true);
            }}
            onOpenAdminFolder={() => {
              setAdminInitialTab('students');
              setRoute({ view: 'admin' });
            }}
            onOpenVisitorDetails={handleOpenVisitorDetails}
            onGoHome={() => setRoute({ view: 'welcome' })}
          />
        )}

      {route.view === 'exercise' &&
        activeExercise &&
        canAccessLevel(activeExercise.level, Boolean(currentUser)) && (
        <>
          {activeExercise.category === 'lesen-1' && (
            <LesenTeil1View
              exercise={activeExercise}
              onComplete={(s, m) => handleSaveProgress(activeExercise.id, s, m)}
              onBackToCatalog={() =>
                setRoute({ view: 'catalog', level: activeExercise.level })
              }
              onBackToHome={() => setRoute({ view: 'welcome' })}
            />
          )}
          {activeExercise.category === 'lesen-2' && (
            <LesenTeil2View
              exercise={activeExercise}
              onComplete={(s, m) => handleSaveProgress(activeExercise.id, s, m)}
              onBackToCatalog={() =>
                setRoute({ view: 'catalog', level: activeExercise.level })
              }
              onBackToHome={() => setRoute({ view: 'welcome' })}
            />
          )}
          {activeExercise.category === 'lesen-3' && (
            <LesenTeil3View
              exercise={activeExercise}
              onComplete={(s, m) => handleSaveProgress(activeExercise.id, s, m)}
              onBackToCatalog={() =>
                setRoute({ view: 'catalog', level: activeExercise.level })
              }
              onBackToHome={() => setRoute({ view: 'welcome' })}
            />
          )}
          {activeExercise.category === 'sprachbausteine-1' && (
            <Sprachbausteine1View
              exercise={activeExercise}
              onComplete={(s, m) => handleSaveProgress(activeExercise.id, s, m)}
              onBackToCatalog={() =>
                setRoute({ view: 'catalog', level: activeExercise.level })
              }
              onBackToHome={() => setRoute({ view: 'welcome' })}
            />
          )}
          {activeExercise.category === 'sprachbausteine-2' && (
            <Sprachbausteine2View
              exercise={activeExercise}
              onComplete={(s, m) => handleSaveProgress(activeExercise.id, s, m)}
              onBackToCatalog={() =>
                setRoute({ view: 'catalog', level: activeExercise.level })
              }
              onBackToHome={() => setRoute({ view: 'welcome' })}
            />
          )}
          {activeExercise.category === 'hoeren' && (
            <HoerenView
              exercise={activeExercise}
              onComplete={(s, m) => handleSaveProgress(activeExercise.id, s, m)}
              onBackToCatalog={() =>
                setRoute({ view: 'catalog', level: activeExercise.level })
              }
              onBackToHome={() => setRoute({ view: 'welcome' })}
            />
          )}
          {activeExercise.category === 'schreiben' && (
            <SchreibenView
              exercise={activeExercise}
              serverDraftText={serverDrafts[activeExercise.id]?.text}
              onSaveDraft={handleSaveWritingDraft}
              onComplete={(s, m) => handleSaveProgress(activeExercise.id, s, m)}
              onBackToCatalog={() =>
                setRoute({ view: 'catalog', level: activeExercise.level })
              }
              onBackToHome={() => setRoute({ view: 'welcome' })}
            />
          )}
          {activeExercise.category === 'sprechen' && (
            <SprechenView
              exercise={activeExercise}
              isCompleted={progressMap[activeExercise.id]?.completed === true}
              onMarkCompleted={() => handleSaveProgress(activeExercise.id, 1, 1)}
              onBackToCatalog={() =>
                setRoute({ view: 'catalog', level: activeExercise.level })
              }
              onBackToHome={() => setRoute({ view: 'welcome' })}
            />
          )}
          {activeExercise.category === 'grammatik' && (
            <GrammatikView
              exercise={activeExercise}
              onComplete={(s, m) => handleSaveProgress(activeExercise.id, s, m)}
              onBackToCatalog={() =>
                setRoute({ view: 'catalog', level: activeExercise.level })
              }
              onBackToHome={() => setRoute({ view: 'welcome' })}
            />
          )}
          {activeExercise.category === 'tipps' && (
            <TippsView
              exercise={activeExercise}
              isCompleted={progressMap[activeExercise.id]?.completed === true}
              onMarkCompleted={() => handleSaveProgress(activeExercise.id, 1, 1)}
              onBackToCatalog={() =>
                setRoute({ view: 'catalog', level: activeExercise.level })
              }
              onBackToHome={() => setRoute({ view: 'welcome' })}
            />
          )}
          {activeExercise.category === 'modelltest' && (
            <ModelltestView
              exercise={activeExercise}
              allExercises={ALL_EXERCISES}
              serverDraftText={serverDrafts[activeExercise.id]?.text}
              onSaveDraft={handleSaveWritingDraft}
              onComplete={(s, m) => handleSaveProgress(activeExercise.id, s, m)}
              onBackToCatalog={() =>
                setRoute({ view: 'catalog', level: activeExercise.level })
              }
              onBackToHome={() => setRoute({ view: 'welcome' })}
            />
          )}
          <FooterVisitorBar
            variant="light"
            visitorSummary={visitorSummary}
            isAdmin={currentUser?.role === 'admin'}
            onOpenVisitorDetails={handleOpenVisitorDetails}
          />
        </>
      )}
    </>
  );
}
