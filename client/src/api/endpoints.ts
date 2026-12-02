import { api } from "./client.js";
import type {
  AdultUser,
  AttemptResult,
  ChildProfile,
  Consent,
  HomeSummary,
  PlacementStep,
  NextExercisePublic,
  ProgressResponse,
  ChildEnrollment,
  DirectorDashboardData,
  SchoolMembership,
  StudentFileData,
  TeacherDashboardData,
  ReflectionInput,
  ReviewAnswerResult,
  ReviewComment,
  ReviewExercise,
  ReviewExerciseSummary,
  ReviewPendingComment,
  ReviewSkill,
  SkillPathResult,
  StartSessionResponse,
} from "./types.js";

export function register(email: string, password: string) {
  return api.post<AdultUser>("/api/auth/register", { email, password });
}

export function login(email: string, password: string) {
  return api.post<AdultUser>("/api/auth/login", { email, password });
}

export function logout() {
  return api.post<void>("/api/auth/logout");
}

export function me() {
  return api.get<AdultUser>("/api/auth/me");
}

export function createConsent(scope: string) {
  return api.post<Consent>("/api/consent", { scope });
}

export function createChild(consentId: string, displayName: string, grade: number, socialCheckInConsent = false) {
  return api.post<ChildProfile>("/api/children", { consentId, displayName, grade, socialCheckInConsent });
}

export async function listChildren(): Promise<ChildProfile[]> {
  const { children } = await api.get<{ children: ChildProfile[] }>("/api/children");
  return children;
}

/** Empieza (o repite) la evaluación de ubicación adaptativa; trae la primera pregunta. */
export function startPlacement(childId: string) {
  return api.post<PlacementStep & { sessionId: string }>(`/api/children/${childId}/initial-assessment`);
}

/** Responde una pregunta de la ubicación; trae la siguiente (depende de esta) o el resultado. */
export function answerPlacement(childId: string, sessionId: string, answer: { exerciseId: string; selectedOptionId?: string; dontKnow?: true; responseTimeMs?: number }) {
  return api.post<PlacementStep>(`/api/children/${childId}/initial-assessment/${sessionId}/answers`, answer);
}

export function startSession(childId: string, mathSkillId?: string) {
  return api.post<StartSessionResponse>(`/api/children/${childId}/sessions`, mathSkillId ? { mathSkillId } : undefined);
}

export function getSkillPath(childId: string) {
  return api.get<SkillPathResult>(`/api/children/${childId}/skill-path`);
}

/** `theme`: historia pedida por la ruleta (un interés del niño o "neutro"), specs/027. */
export function getNextExercise(childId: string, sessionId: string, theme?: string, easier = false) {
  const themeParam = theme ? `&theme=${encodeURIComponent(theme)}` : "";
  const easierParam = easier ? "&easier=1" : "";
  return api.get<NextExercisePublic>(`/api/children/${childId}/next-exercise?sessionId=${sessionId}${themeParam}${easierParam}`);
}

export interface SubmitAttemptInput {
  exerciseId: string;
  selectedOptionId: string;
  responseTimeMs?: number;
  hintsUsed?: number;
  /** Cómo respondió (specs/027): solo para medir, el motor no lo usa. */
  answerMode?: "botones" | "globos" | "laberinto" | "escalera" | "ruleta";
}

/** Comodín «Mitad» de la escalera (specs/027): ids de las alternativas incorrectas que se ocultan. */
export function fiftyFifty(sessionId: string, exerciseId: string) {
  return api.post<{ hideOptionIds: string[] }>(`/api/sessions/${sessionId}/fifty-fifty`, { exerciseId });
}

export function submitAttempt(sessionId: string, input: SubmitAttemptInput) {
  return api.post<AttemptResult>(`/api/sessions/${sessionId}/attempts`, input);
}

export interface SubmitSpotErrorAttemptInput {
  exerciseId: string;
  wrongOptionId: string;
  chosenCode: string;
}

export function submitSpotErrorAttempt(sessionId: string, input: SubmitSpotErrorAttemptInput) {
  return api.post<AttemptResult>(`/api/sessions/${sessionId}/spot-error-attempts`, input);
}

export function submitFindStepAttempt(sessionId: string, input: { exerciseId: string; wrongOptionId: string; chosenLine: number }) {
  return api.post<AttemptResult>(`/api/sessions/${sessionId}/find-step-attempts`, input);
}

export interface PauseEventInput {
  kind: "respiracion" | "movimiento";
  accepted: boolean;
  durationMs?: number;
  /** Ejercicio concreto de la pausa (lib/pauses.ts), para no repetirlo en la sesión. */
  exerciseKey?: string;
}

/** Autorreporte con caritas (1-5) en la primera práctica del día; vacío = lo saltó. */
export interface CheckInInput {
  mood?: number;
  mathFeeling?: number;
}

export function submitCheckIn(sessionId: string, input: CheckInInput) {
  return api.post<{ id: string }>(`/api/sessions/${sessionId}/check-in`, input);
}

export function submitPauseEvent(sessionId: string, input: PauseEventInput) {
  return api.post<{ id: string; accepted: boolean }>(`/api/sessions/${sessionId}/pause-events`, input);
}

export interface PauseInsightItem {
  key: string;
  kind: string;
  taken: number;
  measured: number;
  before: number | null;
  after: number | null;
  lift: number | null;
  improved: number;
}
export interface PauseInsights {
  offered: number;
  accepted: number;
  overall: { measured: number; before: number | null; after: number | null; lift: number | null; improved: number };
  items: PauseInsightItem[];
}

/** Métrica de éxito de las pausas: aciertos en las respuestas siguientes vs las anteriores. */
export function getPauseInsights(childId: string) {
  return api.get<PauseInsights>(`/api/children/${childId}/pause-insights`);
}

export function getProgress(childId: string) {
  return api.get<ProgressResponse>(`/api/children/${childId}/progress`);
}

export function setCompanion(childId: string, companion: string) {
  return api.patch<{ id: string; companion: string }>(`/api/children/${childId}/companion`, { companion });
}

export function setInterests(childId: string, interests: string[]) {
  return api.patch<{ id: string; interests: string[] }>(`/api/children/${childId}/interests`, { interests });
}

export function setMascotName(childId: string, mascotName: string) {
  return api.patch<{ id: string; mascotName: string }>(`/api/children/${childId}/mascot-name`, { mascotName });
}

export function submitReflection(sessionId: string, input: ReflectionInput) {
  return api.post<{ id: string }>(`/api/sessions/${sessionId}/reflection`, input);
}

export function playHomeGame(childId: string, mathSkillId: string) {
  return api.post<{ timesPlayed: number }>(`/api/children/${childId}/home-games`, { mathSkillId });
}

export function completeSession(sessionId: string) {
  return api.post<{ id: string; starAwarded: boolean }>(`/api/sessions/${sessionId}/complete`);
}

/// Premio de puntaje al terminar la práctica (specs/035): su tabla de campeones (solo propia).
export interface SessionScore {
  points: number;
  place: number;
  inTable: boolean;
  newRecord: boolean;
  firstGame: boolean;
  canSign: boolean;
  name: string | null;
  pointsToTable: number | null;
  table: Array<{ place: number; points: number; name: string | null; mine: boolean }>;
}

export function getSessionScore(sessionId: string) {
  return api.post<SessionScore>(`/api/sessions/${sessionId}/score`);
}

export function signSessionScore(sessionId: string, name: string) {
  return api.post<SessionScore>(`/api/sessions/${sessionId}/score/name`, { name });
}

export function getHomeSummary(childId: string) {
  return api.get<HomeSummary>(`/api/children/${childId}/home`);
}

// ---- Modo revisión ----

export function reviewSkills(grade: number) {
  return api.get<{ grade: number; skills: ReviewSkill[] }>(`/api/review/skills?grade=${grade}`);
}

export function reviewSkillExercises(skillId: string) {
  return api.get<{ skill: ReviewExercise["skill"]; exercises: ReviewExerciseSummary[] }>(`/api/review/skills/${skillId}/exercises`);
}

export function reviewExercise(exerciseId: string) {
  return api.get<ReviewExercise>(`/api/review/exercises/${exerciseId}`);
}

export function reviewAnswer(exerciseId: string, selectedOptionId: string) {
  return api.post<ReviewAnswerResult>(`/api/review/exercises/${exerciseId}/answer`, { selectedOptionId });
}

export function reviewAddComment(exerciseId: string, text: string) {
  return api.post<ReviewComment>(`/api/review/exercises/${exerciseId}/comments`, { text });
}

export function reviewDeleteComment(commentId: string) {
  return api.delete<void>(`/api/review/comments/${commentId}`);
}

export async function reviewPendingComments(): Promise<ReviewPendingComment[]> {
  const { comments } = await api.get<{ comments: ReviewPendingComment[] }>("/api/review/comments");
  return comments;
}

// ---- Paneles escolares (specs/014) ----

export async function mySchools(): Promise<SchoolMembership[]> {
  return (await api.get<{ schools: SchoolMembership[] }>("/api/school/mine")).schools;
}
export function createSchool(name: string) {
  return api.post<{ id: string; name: string; staffCode: string }>("/api/school", { name });
}
export function joinSchool(staffCode: string) {
  return api.post<{ id: string; name: string }>("/api/school/join", { staffCode });
}
export function createClassroom(schoolId: string, name: string, grade: number) {
  return api.post<{ id: string; name: string; grade: number; joinCode: string }>(`/api/school/${schoolId}/classrooms`, { name, grade });
}
export function teacherDashboard(classroomId: string) {
  return api.get<TeacherDashboardData>(`/api/school/classrooms/${classroomId}/dashboard`);
}
export function studentFile(classroomId: string, childId: string) {
  return api.get<StudentFileData>(`/api/school/classrooms/${classroomId}/students/${childId}`);
}
export function addTeacherNote(classroomId: string, childId: string, text: string) {
  return api.post<{ id: string; text: string; createdAt: string }>(`/api/school/classrooms/${classroomId}/students/${childId}/notes`, { text });
}
export function directorDashboard(schoolId: string) {
  return api.get<DirectorDashboardData>(`/api/school/${schoolId}/director`);
}
export async function childEnrollment(childId: string): Promise<ChildEnrollment | null> {
  return (await api.get<{ enrollment: ChildEnrollment | null }>(`/api/children/${childId}/classroom`)).enrollment;
}
export function joinClassroom(childId: string, joinCode: string, shareEmotions: boolean) {
  return api.post<ChildEnrollment>(`/api/children/${childId}/classroom`, { joinCode, shareEmotions });
}
export function setShareEmotions(childId: string, shareEmotions: boolean) {
  return api.patch<{ shareEmotions: boolean }>(`/api/children/${childId}/classroom`, { shareEmotions });
}
export function leaveClassroom(childId: string) {
  return api.delete<void>(`/api/children/${childId}/classroom`);
}

// ---------- Espacio familia y pregunta social (specs/018) ----------

export function getFamilyStatus() {
  return api.get<{ hasPin: boolean; unlocked: boolean; plan: "familia" | "gratis" }>("/api/family/status");
}

export function setFamilyPin(pin: string, password: string) {
  return api.put<void>("/api/family/pin", { pin, password });
}

export function unlockFamily(pin: string) {
  return api.post<void>("/api/family/unlock", { pin });
}

export function lockFamily() {
  return api.post<void>("/api/family/lock", {});
}

export function getSocialCheckIn(childId: string) {
  return api.get<{ due: boolean }>(`/api/children/${childId}/social-check-in`);
}

export function submitSocialCheckIn(childId: string, answer: { recess?: number; confidant?: number; excluded?: string }) {
  return api.post<{ id: string }>(`/api/children/${childId}/social-check-in`, answer);
}

export function setSocialConsent(childId: string, enabled: boolean, deleteAnswers = false) {
  return api.put<{ enabled: boolean }>(`/api/children/${childId}/social-consent`, deleteAnswers ? { enabled, deleteAnswers } : { enabled });
}

/** Avisos por correo a la familia (specs/031). */
export interface NotificationPrefs {
  email: string;
  notifyDailyProgress: boolean;
  notifyInactivity: boolean;
  /** Recordatorio diario de repaso al celular (17:00 de Chile). Ausente en servidores antiguos. */
  notifyReview?: boolean;
  /** "resend" = se envían de verdad; "archivo" o "desactivado" = todavía no salen correos. */
  provider?: string;
  /** Avisos también por correo (specs/032). */
  notifyByEmail?: boolean;
  /** Celulares de la familia que reciben avisos. */
  pushDevices?: number;
  /** Clave pública para suscribir el celular; null = avisos al celular no configurados en el servidor. */
  pushPublicKey?: string | null;
}
export function getNotificationPrefs() {
  return api.get<NotificationPrefs>("/api/family/notifications");
}
export function updateNotificationPrefs(prefs: Partial<Pick<NotificationPrefs, "notifyDailyProgress" | "notifyInactivity" | "notifyReview" | "notifyByEmail">>) {
  return api.patch<NotificationPrefs>("/api/family/notifications", prefs);
}
export function subscribePush(subscription: PushSubscriptionJSON) {
  return api.post<NotificationPrefs>("/api/family/notifications/push", subscription);
}
export function unsubscribePush(endpoint: string) {
  return api.delete<NotificationPrefs>("/api/family/notifications/push", { endpoint });
}
export function testPush() {
  return api.post<{ delivered: number }>("/api/family/notifications/push/test");
}

/** Cobro del plan Familia (specs/033). */
export interface BillingStatus {
  plan: "familia" | "gratis";
  subscription: { cycle: "mensual" | "anual" | "codigo"; status: "activa" | "cancelada"; currentPeriodEnd: string; provider: string } | null;
  prices: { mensual: number; anual: number };
  /** "mercadopago" | "simulado" (pruebas, sin dinero) | "desactivado" (pagos todavía no habilitados). */
  provider: string;
}
export function getBilling() {
  return api.get<BillingStatus>("/api/family/billing");
}
export function startCheckout(cycle: "mensual" | "anual") {
  return api.post<{ url: string }>("/api/family/billing/checkout", { cycle });
}
export function redeemCode(code: string) {
  return api.post<BillingStatus>("/api/family/billing/code", { code });
}
export function cancelSubscription() {
  return api.post<BillingStatus>("/api/family/billing/cancel");
}

// ---- Panel Eureka (specs/037): métricas de uso, solo cuentas de administración ----

export interface AdminMetrics {
  today: string;
  summary: {
    families: number;
    children: number;
    diagnosticsDone: number;
    childrenPracticed: number;
    active7: number;
    active30: number;
    returned: number;
    inactive: number;
    practices: number;
    answers: number;
    accuracy: number | null;
    avgPracticeDays: number | null;
  };
  daily: Array<{ day: string; activeChildren: number; practices: number; answers: number; accuracy: number | null }>;
  codes: Array<{ code: string | null; families: number; children: number; practicing: number; active7: number; practices: number; lastPractice: string | null }>;
  answerModes: Array<{ mode: string; answers: number; accuracy: number | null }>;
}

export function getAdminMetrics(days: number) {
  return api.get<AdminMetrics>(`/api/admin/metrics?dias=${days}`);
}
