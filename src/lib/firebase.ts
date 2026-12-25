import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  getDocs,
  getDoc,
  getDocFromServer,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp,
  Timestamp,
  Firestore,
  Unsubscribe
} from 'firebase/firestore';
import {
  getAuth,
  Auth
} from 'firebase/auth';
import {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL,
  FirebaseStorage
} from 'firebase/storage';
import firebaseAppletConfig from '../../firebase-applet-config.json';
import {
  Project,
  Service,
  Skill,
  Experience,
  Testimonial,
  Enquiry,
  WebsiteSettings
} from '../types';
import {
  defaultProjects,
  defaultServices,
  defaultSkills,
  defaultExperiences,
  defaultTestimonials,
  defaultSettings
} from '../data/defaultData';
import {
  normalizeUrl,
  sanitizeSlug,
  sanitizeForFirestore,
  emitDataSync
} from './utils';
import {
  idbGet,
  idbSet,
  compressImageFileToDataUrl,
  compressDataUrlIfOversized
} from './storage';

export const ADMIN_EMAIL = 'vkalvaro1005@gmail.com';
export const PUBLIC_CONTACT_EMAIL = 'contact@vpcreations.in';
const MAX_IMAGE_CHARS = 400_000;

/**
 * Ensures the private owner/admin Gmail is never displayed on any public or portal page.
 */
export function getPublicEmail(email?: string | null): string {
  const cleaned = (email || '').trim();
  if (!cleaned || cleaned.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
    return PUBLIC_CONTACT_EMAIL;
  }
  return cleaned;
}

export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  firestoreDatabaseId?: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  measurementId?: string;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function getStoredFirebaseConfig(): FirebaseConfig | null {
  try {
    // 1. Primary: Provisioned firebase-applet-config.json so every visitor connects to the live database
    const bundled = firebaseAppletConfig as Partial<FirebaseConfig>;
    if (
      bundled?.apiKey &&
      bundled?.projectId &&
      bundled.projectId !== 'remixed-project-id'
    ) {
      return {
        apiKey: bundled.apiKey,
        authDomain: bundled.authDomain || `${bundled.projectId}.firebaseapp.com`,
        projectId: bundled.projectId,
        firestoreDatabaseId: bundled.firestoreDatabaseId || '(default)',
        storageBucket: bundled.storageBucket || `${bundled.projectId}.firebasestorage.app`,
        messagingSenderId: bundled.messagingSenderId || '',
        appId: bundled.appId || '',
        measurementId: bundled.measurementId || ''
      };
    }

    // 2. Fallback: localStorage override from Admin UI (legacy/manual setup)
    const customConfig = localStorage.getItem('vp_firebase_config');
    if (customConfig) {
      const parsed = JSON.parse(customConfig);
      if (parsed.apiKey && parsed.projectId) return parsed;
    }

    // 3. Fallback: Vite environment variables
    const metaEnv = (import.meta as any).env || {};
    const envConfig: FirebaseConfig = {
      apiKey: metaEnv.VITE_FIREBASE_API_KEY || '',
      authDomain: metaEnv.VITE_FIREBASE_AUTH_DOMAIN || '',
      projectId: metaEnv.VITE_FIREBASE_PROJECT_ID || '',
      firestoreDatabaseId: metaEnv.VITE_FIREBASE_DATABASE_ID || '(default)',
      storageBucket: metaEnv.VITE_FIREBASE_STORAGE_BUCKET || '',
      messagingSenderId: metaEnv.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
      appId: metaEnv.VITE_FIREBASE_APP_ID || '',
    };

    if (envConfig.apiKey && envConfig.projectId) {
      return envConfig;
    }
  } catch (err) {
    console.warn('Error reading firebase config:', err);
  }
  return null;
}

let appInstance: FirebaseApp | null = null;
let firestoreInstance: Firestore | null = null;
let authInstance: Auth | null = null;
let storageInstance: FirebaseStorage | null = null;
let connectionTested = false;

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: authInstance?.currentUser?.uid ?? null,
      email: authInstance?.currentUser?.email ?? null,
      emailVerified: authInstance?.currentUser?.emailVerified ?? null,
      isAnonymous: authInstance?.currentUser?.isAnonymous ?? null,
      tenantId: authInstance?.currentUser?.tenantId ?? null,
      providerInfo:
        authInstance?.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  if (!firestoreInstance || connectionTested) return;
  connectionTested = true;
  try {
    await getDocFromServer(doc(firestoreInstance, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration. Firestore client is offline.');
    }
  }
}

export function initFirebase() {
  const config = getStoredFirebaseConfig();
  if (!config) return null;

  try {
    if (!getApps().length) {
      appInstance = initializeApp(config);
    } else {
      appInstance = getApp();
    }
    const dbId = config.firestoreDatabaseId && config.firestoreDatabaseId !== '(default)'
      ? config.firestoreDatabaseId
      : '(default)';
    firestoreInstance = getFirestore(appInstance, dbId);
    authInstance = getAuth(appInstance);
    storageInstance = getStorage(appInstance);
    void testConnection();
    return { app: appInstance, db: firestoreInstance, auth: authInstance, storage: storageInstance };
  } catch (e) {
    console.error('Firebase init failed:', e);
    return null;
  }
}

// Initialize on module load
initFirebase();

export function isFirebaseConfigured(): boolean {
  return !!getStoredFirebaseConfig() && !!firestoreInstance;
}

export function isAuthorizedAdminSession(): boolean {
  const currentUser = authInstance?.currentUser;
  return !!currentUser && currentUser.email?.toLowerCase() === ADMIN_EMAIL;
}

export { firestoreInstance as db, authInstance as auth, storageInstance as storage };

// --- Local Cache Helpers (Provides fast initial paint & offline fallback when Firebase is unconfigured) ---
const LOCAL_KEYS = {
  projects: 'vp_portfolio_projects',
  deletedProjects: 'vp_portfolio_deleted_projects',
  services: 'vp_portfolio_services',
  deletedServices: 'vp_portfolio_deleted_services',
  skills: 'vp_portfolio_skills',
  deletedSkills: 'vp_portfolio_deleted_skills',
  experience: 'vp_portfolio_experience',
  deletedExperience: 'vp_portfolio_deleted_experience',
  testimonials: 'vp_portfolio_testimonials',
  deletedTestimonials: 'vp_portfolio_deleted_testimonials',
  enquiries: 'vp_portfolio_enquiries',
  deletedEnquiries: 'vp_portfolio_deleted_enquiries',
  settings: 'vp_portfolio_settings',
  deletedRecordsMeta: 'vp_portfolio_deleted_records_meta'
};

const LEGACY_SKIP_IDS = new Set([
  'dressup-closets',
  'n8n-business-pipeline',
  'tiaara-clothing'
]);

interface DeletedRecordsMeta {
  deletedProjectIds: string[];
  deletedServiceIds: string[];
  deletedSkillIds: string[];
  deletedExperienceIds: string[];
  deletedTestimonialIds: string[];
  deletedEnquiryIds: string[];
  seeded: boolean;
}

const EMPTY_META: DeletedRecordsMeta = {
  deletedProjectIds: [],
  deletedServiceIds: [],
  deletedSkillIds: [],
  deletedExperienceIds: [],
  deletedTestimonialIds: [],
  deletedEnquiryIds: [],
  seeded: false
};

function getLocal<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key);
    if (item === null) return fallback;
    return JSON.parse(item);
  } catch {
    return fallback;
  }
}

async function readCache<T>(key: string, fallback: T): Promise<T> {
  const idbVal = await idbGet<T>(key);
  if (idbVal !== null && idbVal !== undefined) {
    return idbVal;
  }
  const lsVal = getLocal<T | null>(key, null);
  if (lsVal !== null && lsVal !== undefined) {
    void idbSet(key, lsVal);
    return lsVal;
  }
  return fallback;
}

async function writeCache<T>(key: string, value: T): Promise<void> {
  const savedToIdb = await idbSet(key, value);
  const serialized = JSON.stringify(value);

  try {
    localStorage.setItem(key, serialized);
    return;
  } catch {
    if (savedToIdb) {
      try {
        const existingLsProjects = getLocal<Project[] | null>(LOCAL_KEYS.projects, null);
        if (existingLsProjects && key !== LOCAL_KEYS.projects) {
          const existingIdbProjects = await idbGet<Project[]>(LOCAL_KEYS.projects);
          if (!existingIdbProjects) {
            await idbSet(LOCAL_KEYS.projects, existingLsProjects);
          }
        }
        localStorage.removeItem(LOCAL_KEYS.projects);
        if (key !== LOCAL_KEYS.projects) {
          localStorage.setItem(key, serialized);
        }
      } catch {
        // IndexedDB holds authoritative cache
      }
      return;
    }

    throw new Error('Unable to save changes to browser storage. Please use a smaller image or image URL.');
  }
}

function toIsoString(val: unknown): string | undefined {
  if (!val) return undefined;
  if (typeof val === 'string') return val;
  if (val instanceof Timestamp) return val.toDate().toISOString();
  if (typeof val === 'object' && val !== null && 'toDate' in val && typeof (val as any).toDate === 'function') {
    return (val as any).toDate().toISOString();
  }
  if (typeof val === 'object' && val !== null && 'seconds' in val && typeof (val as any).seconds === 'number') {
    return new Date((val as any).seconds * 1000).toISOString();
  }
  return undefined;
}

function normalizeDocData<T extends Record<string, any>>(raw: Record<string, any>, id: string): T {
  const out: Record<string, any> = { ...raw, id };
  if ('createdAt' in out) {
    const iso = toIsoString(out.createdAt);
    if (iso) out.createdAt = iso;
    else delete out.createdAt;
  }
  if ('updatedAt' in out) {
    const iso = toIsoString(out.updatedAt);
    if (iso) out.updatedAt = iso;
    else delete out.updatedAt;
  }
  return out as T;
}

function clampString(val: unknown, maxLen: number): string {
  const str = typeof val === 'string' ? val.trim() : String(val ?? '').trim();
  return str.length > maxLen ? str.slice(0, maxLen) : str;
}

function clampStringList(val: unknown, maxItems: number, maxItemLen = 300): string[] {
  if (!Array.isArray(val)) return [];
  return val
    .map((item) => clampString(item, maxItemLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

function clampSafeId(raw: string, prefix: string): string {
  const cleaned = (raw || '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/(^-|-$)+/g, '')
    .slice(0, 128);
  return cleaned || `${prefix}-${Date.now()}`;
}

function ensureAdminAuthOrThrow() {
  if (!isFirebaseConfigured()) return;
  const user = authInstance?.currentUser;
  if (!user || user.email?.toLowerCase() !== ADMIN_EMAIL) {
    throw new Error(
      'Admin sign-in required. Please sign in with the authorized owner Google account so changes publish live to all visitors.'
    );
  }
}

// --- Payload Sanitizers matching firestore.rules & firebase-blueprint.json verbatim ---
function buildProjectFirestorePayload(project: Project) {
  const cleanId = clampSafeId(project.id, 'proj');
  const cleanSlug = clampSafeId(sanitizeSlug(project.slug || project.title || cleanId), 'project');
  const cleanShort = clampString(project.shortDescription || project.description || '', 2000);
  const cleanDesc = clampString(project.description || project.shortDescription || '', 10000);
  const cleanImage = (project.image || '/images/topfashion.jpg').trim();

  if (cleanImage.length > MAX_IMAGE_CHARS) {
    throw new Error('Project image exceeds 400KB size limit. Please upload a smaller image or use an image URL.');
  }

  const gallery = Array.isArray(project.gallery)
    ? project.gallery
        .filter((g) => typeof g === 'string' && g.trim().length > 0 && g.trim().length <= MAX_IMAGE_CHARS)
        .slice(0, 10)
    : undefined;

  const orderNum =
    typeof project.order === 'number' && !Number.isNaN(project.order)
      ? Math.min(10000, Math.max(0, Math.round(project.order)))
      : 1;

  const payload: Record<string, any> = {
    id: cleanId,
    title: clampString(project.title, 200) || 'Untitled Project',
    slug: cleanSlug,
    category: clampString(project.category, 150) || 'E-Commerce',
    shortDescription: cleanShort,
    description: cleanDesc,
    image: cleanImage,
    technologies: clampStringList(project.technologies, 30, 80),
    featured: !!project.featured,
    order: orderNum,
  };

  if (project.subtitle !== undefined) payload.subtitle = clampString(project.subtitle, 200);
  if (project.browserUrl !== undefined) payload.browserUrl = clampString(project.browserUrl, 300);
  if (project.bannerHeadline !== undefined) payload.bannerHeadline = clampString(project.bannerHeadline, 300);
  if (project.bannerSubheadline !== undefined) payload.bannerSubheadline = clampString(project.bannerSubheadline, 400);
  if (project.problem !== undefined) payload.problem = clampString(project.problem, 5000);
  if (project.solution !== undefined) payload.solution = clampString(project.solution, 5000);
  if (project.challenges !== undefined) payload.challenges = clampString(project.challenges, 5000);
  if (project.results !== undefined) payload.results = clampString(project.results, 5000);
  if (project.clientType !== undefined) payload.clientType = clampString(project.clientType, 200);
  if (gallery) payload.gallery = gallery;
  if (Array.isArray(project.keyBadges)) payload.keyBadges = clampStringList(project.keyBadges, 10, 60);
  if (Array.isArray(project.features)) payload.features = clampStringList(project.features, 30, 300);
  if (Array.isArray(project.developmentProcess)) {
    payload.developmentProcess = clampStringList(project.developmentProcess, 20, 300);
  }
  if (project.architecture && typeof project.architecture === 'object') {
    payload.architecture = sanitizeForFirestore({
      frontend: project.architecture.frontend ? clampString(project.architecture.frontend, 300) : undefined,
      backend: project.architecture.backend ? clampString(project.architecture.backend, 300) : undefined,
      database: project.architecture.database ? clampString(project.architecture.database, 300) : undefined,
      payments: project.architecture.payments ? clampString(project.architecture.payments, 300) : undefined,
      hosting: project.architecture.hosting ? clampString(project.architecture.hosting, 300) : undefined,
    });
  }
  if (Array.isArray(project.metrics)) {
    payload.metrics = project.metrics.slice(0, 10).map((m) =>
      sanitizeForFirestore({
        label: clampString(m?.label, 120),
        value: clampString(m?.value, 120),
        desc: clampString(m?.desc, 300),
      })
    );
  }
  if (project.liveUrl !== undefined) payload.liveUrl = clampString(normalizeUrl(project.liveUrl), 500);
  if (project.githubUrl !== undefined) payload.githubUrl = clampString(normalizeUrl(project.githubUrl), 500);

  return { cleanId, payload: sanitizeForFirestore(payload) };
}

function buildServiceFirestorePayload(service: Service) {
  const cleanId = clampSafeId(service.id, 'serv');
  const cleanSlug = clampSafeId(sanitizeSlug(service.slug || service.title || cleanId), 'service');
  const payload: Record<string, any> = {
    id: cleanId,
    title: clampString(service.title, 200) || 'Service',
    slug: cleanSlug,
    description: clampString(service.description, 6000),
    icon: clampString(service.icon, 64) || 'Globe',
    features: clampStringList(service.features, 40, 300),
    benefits: clampStringList(service.benefits, 40, 300),
    technologies: clampStringList(service.technologies, 40, 80),
    featured: !!service.featured,
    order: typeof service.order === 'number' && !Number.isNaN(service.order)
      ? Math.min(10000, Math.max(0, Math.round(service.order)))
      : 1,
  };
  if (service.category !== undefined) payload.category = clampString(service.category, 150);
  if (service.subtitle !== undefined) payload.subtitle = clampString(service.subtitle, 300);
  if (service.businessProblem !== undefined) payload.businessProblem = clampString(service.businessProblem, 3000);
  if (service.howItWorks !== undefined) payload.howItWorks = clampString(service.howItWorks, 3000);
  if (Array.isArray(service.deliveryTypes)) {
    payload.deliveryTypes = clampStringList(service.deliveryTypes, 20, 120);
  }
  if (Array.isArray(service.subServices)) {
    payload.subServices = service.subServices
      .filter((item) => item && item.title?.trim())
      .slice(0, 30)
      .map((item) =>
        sanitizeForFirestore({
          title: clampString(item.title, 180),
          description: clampString(item.description, 600),
          features: clampStringList(item.features, 15, 200),
        })
      );
  }
  if (Array.isArray(service.examples)) {
    payload.examples = service.examples
      .filter((ex) => ex && ex.title?.trim())
      .slice(0, 15)
      .map((ex) =>
        sanitizeForFirestore({
          title: clampString(ex.title, 200),
          steps: clampStringList(ex.steps, 12, 220),
        })
      );
  }
  if (Array.isArray(service.developmentProcess)) {
    payload.developmentProcess = service.developmentProcess.slice(0, 20).map((step) =>
      sanitizeForFirestore({
        step: clampString(step?.step, 30),
        title: clampString(step?.title, 150),
        desc: clampString(step?.desc, 500),
      })
    );
  }
  if (Array.isArray(service.faq)) {
    payload.faq = service.faq.slice(0, 20).map((f) =>
      sanitizeForFirestore({
        question: clampString(f?.question, 300),
        answer: clampString(f?.answer, 1000),
      })
    );
  }
  return { cleanId, payload: sanitizeForFirestore(payload) };
}

const VALID_SKILL_CATEGORIES = new Set([
  'Frontend',
  'Backend',
  'Database',
  'Payments',
  'Automation',
  'Deployment',
  'AI'
]);

function buildSkillFirestorePayload(skill: Skill) {
  const cleanId = clampSafeId(skill.id, 'skill');
  const category = VALID_SKILL_CATEGORIES.has(skill.category) ? skill.category : 'Frontend';
  const level = Math.min(100, Math.max(0, Number(skill.level) || 80));
  const payload: Record<string, any> = {
    id: cleanId,
    name: clampString(skill.name, 120) || 'Skill',
    category,
    level,
    order: typeof skill.order === 'number' && !Number.isNaN(skill.order)
      ? Math.min(10000, Math.max(0, Math.round(skill.order)))
      : 1,
  };
  if (skill.icon) payload.icon = clampString(skill.icon, 64);
  return { cleanId, payload: sanitizeForFirestore(payload) };
}

function buildExperienceFirestorePayload(exp: Experience) {
  const cleanId = clampSafeId(exp.id, 'exp');
  const payload: Record<string, any> = {
    id: cleanId,
    year: clampString(exp.year, 60) || '2026',
    title: clampString(exp.title, 200) || 'Milestone',
    description: clampString(exp.description, 5000),
    technologies: clampStringList(exp.technologies, 30, 80),
    order: typeof exp.order === 'number' && !Number.isNaN(exp.order)
      ? Math.min(10000, Math.max(0, Math.round(exp.order)))
      : 1,
  };
  if (exp.role !== undefined) payload.role = clampString(exp.role, 200);
  return { cleanId, payload: sanitizeForFirestore(payload) };
}

function buildTestimonialFirestorePayload(test: Testimonial) {
  const cleanId = clampSafeId(test.id, 'test');
  const rating = Math.min(5, Math.max(1, Number(test.rating) || 5));
  const payload: Record<string, any> = {
    id: cleanId,
    clientName: clampString(test.clientName, 150) || 'Client',
    business: clampString(test.business, 200) || 'Verified Client',
    testimonial: clampString(test.testimonial, 3000) || 'Great work.',
    rating,
    featured: !!test.featured,
  };
  if (test.photo !== undefined && test.photo.length <= MAX_IMAGE_CHARS) {
    payload.photo = test.photo.trim();
  }
  return { cleanId, payload: sanitizeForFirestore(payload) };
}

function buildSettingsFirestorePayload(settings: WebsiteSettings) {
  const merged = { ...defaultSettings, ...settings };
  const heroImg = (merged.heroImage || defaultSettings.heroImage).trim();
  const favImg = (merged.favicon || defaultSettings.favicon).trim();
  if (heroImg.length > MAX_IMAGE_CHARS || favImg.length > MAX_IMAGE_CHARS) {
    throw new Error('Hero image or favicon exceeds 400KB size limit. Please use a smaller image or URL.');
  }
  return sanitizeForFirestore({
    name: clampString(merged.name, 150),
    tagline: clampString(merged.tagline, 200),
    personName: clampString(merged.personName, 150),
    profession: clampString(merged.profession, 300),
    phone: clampString(merged.phone, 40),
    email: clampString(merged.email, 254),
    whatsappNumber: clampString(merged.whatsappNumber, 40),
    linkedinUrl: clampString(normalizeUrl(merged.linkedinUrl), 500),
    githubUrl: clampString(normalizeUrl(merged.githubUrl), 500),
    instagramUrl: clampString(normalizeUrl(merged.instagramUrl), 500),
    heroTitle: clampString(merged.heroTitle, 300),
    heroSubtitle: clampString(merged.heroSubtitle, 200),
    heroDescription: clampString(merged.heroDescription, 2000),
    heroImage: heroImg,
    resumePdfUrl: clampString(merged.resumePdfUrl, 500),
    seoTitle: clampString(merged.seoTitle, 200),
    seoDescription: clampString(merged.seoDescription, 500),
    favicon: favImg,
    footerText: clampString(merged.footerText, 500),
  });
}

function buildEnquiryCreatePayload(enquiry: Enquiry) {
  return sanitizeForFirestore({
    id: clampSafeId(enquiry.id, 'enq'),
    name: clampString(enquiry.name, 150) || 'Visitor',
    email: clampString(enquiry.email, 254),
    phone: clampString(enquiry.phone || 'Not provided', 40),
    businessName: clampString(enquiry.businessName || 'Independent', 200),
    industry: enquiry.industry ? clampString(enquiry.industry, 150) : undefined,
    serviceRequired: clampString(enquiry.serviceRequired || 'Website Development', 200),
    budgetRange: clampString(enquiry.budgetRange || 'Custom Quote', 100),
    preferredContactMethod: enquiry.preferredContactMethod
      ? clampString(enquiry.preferredContactMethod, 60)
      : undefined,
    message: clampString(enquiry.message, 5000) || 'Enquiry submitted',
    date: clampString(enquiry.date || new Date().toISOString(), 64),
    status: 'New' as const,
    read: false,
  });
}

/**
 * Safely writes to Firestore honoring strict rules:
 * - New doc: sets both createdAt and updatedAt to serverTimestamp()
 * - Existing doc: preserves existing createdAt and sets updatedAt to serverTimestamp()
 */
async function upsertFirestoreDoc(
  colName: string,
  docId: string,
  payload: Record<string, any>
): Promise<void> {
  if (!firestoreInstance) return;
  const path = `${colName}/${docId}`;
  const docRef = doc(firestoreInstance, colName, docId);

  let exists = false;
  let hasCreatedAt = false;
  try {
    const snap = await getDoc(docRef);
    exists = snap.exists();
    hasCreatedAt = exists && snap.data()?.createdAt !== undefined;
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }

  try {
    if (exists && hasCreatedAt) {
      await setDoc(
        docRef,
        { ...payload, updatedAt: serverTimestamp() },
        { merge: true }
      );
    } else if (exists && !hasCreatedAt) {
      // Edge case if doc lacked createdAt: overwrite cleanly after checking
      await setDoc(docRef, {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, exists ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

async function readRemoteDeletedMeta(): Promise<DeletedRecordsMeta> {
  const localMeta = await readCache<DeletedRecordsMeta>(LOCAL_KEYS.deletedRecordsMeta, {
    ...EMPTY_META,
    deletedProjectIds: await readCache<string[]>(LOCAL_KEYS.deletedProjects, []),
    deletedServiceIds: await readCache<string[]>(LOCAL_KEYS.deletedServices, []),
    deletedSkillIds: await readCache<string[]>(LOCAL_KEYS.deletedSkills, []),
    deletedExperienceIds: await readCache<string[]>(LOCAL_KEYS.deletedExperience, []),
    deletedTestimonialIds: await readCache<string[]>(LOCAL_KEYS.deletedTestimonials, []),
    deletedEnquiryIds: await readCache<string[]>(LOCAL_KEYS.deletedEnquiries, []),
  });

  if (!firestoreInstance) return localMeta;

  try {
    const snap = await getDoc(doc(firestoreInstance, 'settings', 'deleted_records'));
    if (snap.exists()) {
      const data = snap.data();
      const merged: DeletedRecordsMeta = {
        deletedProjectIds: Array.isArray(data.deletedProjectIds) ? data.deletedProjectIds : [],
        deletedServiceIds: Array.isArray(data.deletedServiceIds) ? data.deletedServiceIds : [],
        deletedSkillIds: Array.isArray(data.deletedSkillIds) ? data.deletedSkillIds : [],
        deletedExperienceIds: Array.isArray(data.deletedExperienceIds) ? data.deletedExperienceIds : [],
        deletedTestimonialIds: Array.isArray(data.deletedTestimonialIds) ? data.deletedTestimonialIds : [],
        deletedEnquiryIds: Array.isArray(data.deletedEnquiryIds) ? data.deletedEnquiryIds : [],
        seeded: !!data.seeded,
      };
      await writeCache(LOCAL_KEYS.deletedRecordsMeta, merged);
      return merged;
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, 'settings/deleted_records');
  }
  return localMeta;
}

async function writeDeletedMeta(meta: DeletedRecordsMeta): Promise<void> {
  await writeCache(LOCAL_KEYS.deletedRecordsMeta, meta);
  if (firestoreInstance) {
    const cleanMeta = sanitizeForFirestore({
      deletedProjectIds: meta.deletedProjectIds.slice(0, 500),
      deletedServiceIds: meta.deletedServiceIds.slice(0, 200),
      deletedSkillIds: meta.deletedSkillIds.slice(0, 200),
      deletedExperienceIds: meta.deletedExperienceIds.slice(0, 200),
      deletedTestimonialIds: meta.deletedTestimonialIds.slice(0, 200),
      deletedEnquiryIds: meta.deletedEnquiryIds.slice(0, 500),
      seeded: !!meta.seeded,
    });
    await upsertFirestoreDoc('settings', 'deleted_records', cleanMeta);
  }
}

function sortProjects(list: Project[]): Project[] {
  return [...list].sort((a, b) => {
    const orderDiff = (a.order ?? 99) - (b.order ?? 99);
    if (orderDiff !== 0) return orderDiff;
    return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
  });
}

function isSkippedProject(p: Partial<Project>, deletedSet: Set<string>): boolean {
  const id = p.id || '';
  const slug = p.slug || '';
  return (
    (id ? LEGACY_SKIP_IDS.has(id) || deletedSet.has(id) : false) ||
    (slug ? LEGACY_SKIP_IDS.has(slug) || deletedSet.has(slug) : false)
  );
}

let autoSeedPromise: Promise<{ success: boolean; message: string }> | null = null;

// --- Dynamic CRUD & Real-time Sync API ---
export const DataService = {
  /**
   * Automatically seeds Firestore once when the authorized admin connects and Firestore isn't seeded yet.
   * Ensures all visitors immediately share the same cloud-backed dataset.
   */
  async seedAllToFirestore(force = false): Promise<{ success: boolean; message: string }> {
    if (!firestoreInstance) {
      return { success: false, message: 'Firebase is not configured yet.' };
    }
    if (!isAuthorizedAdminSession()) {
      return { success: false, message: 'Please sign in with the authorized owner Google account first.' };
    }
    if (autoSeedPromise && !force) {
      return autoSeedPromise;
    }

    const runner = async (): Promise<{ success: boolean; message: string }> => {
      try {
        const meta = await readRemoteDeletedMeta();
        if (meta.seeded && !force) {
          return { success: true, message: 'Cloud database already synchronized.' };
        }

        const deletedProjects = new Set(meta.deletedProjectIds);
        const deletedServices = new Set(meta.deletedServiceIds);
        const deletedSkills = new Set(meta.deletedSkillIds);
        const deletedExp = new Set(meta.deletedExperienceIds);
        const deletedTests = new Set(meta.deletedTestimonialIds);

        // Check existing docs so we never clobber edits already made by admin
        const [
          existingSettingsSnap,
          existingProjectsSnap,
          existingServicesSnap,
          existingSkillsSnap,
          existingExpSnap,
          existingTestsSnap,
        ] = await Promise.all([
          getDoc(doc(firestoreInstance!, 'settings', 'general')),
          getDocs(collection(firestoreInstance!, 'projects')),
          getDocs(collection(firestoreInstance!, 'services')),
          getDocs(collection(firestoreInstance!, 'skills')),
          getDocs(collection(firestoreInstance!, 'experience')),
          getDocs(collection(firestoreInstance!, 'testimonials')),
        ]);

        if (!existingSettingsSnap.exists() || force) {
          const localSettings = await readCache<WebsiteSettings>(LOCAL_KEYS.settings, defaultSettings);
          const payload = buildSettingsFirestorePayload(localSettings);
          await upsertFirestoreDoc('settings', 'general', payload);
        }

        const existingProjectIds = new Set(existingProjectsSnap.docs.map((d) => d.id));
        const cachedProjects = await readCache<Project[]>(LOCAL_KEYS.projects, defaultProjects);
        const projectSeedSource = cachedProjects.length > 0 ? cachedProjects : defaultProjects;
        for (const p of projectSeedSource) {
          if (isSkippedProject(p, deletedProjects)) continue;
          const { cleanId, payload } = buildProjectFirestorePayload(p);
          if (!existingProjectIds.has(cleanId) || force) {
            await upsertFirestoreDoc('projects', cleanId, payload);
          }
        }

        const existingServiceIds = new Set(existingServicesSnap.docs.map((d) => d.id));
        const cachedServices = await readCache<Service[]>(LOCAL_KEYS.services, defaultServices);
        const serviceSeedSource = cachedServices.length > 0 ? cachedServices : defaultServices;
        for (const s of serviceSeedSource) {
          if (deletedServices.has(s.id) || deletedServices.has(s.slug)) continue;
          const { cleanId, payload } = buildServiceFirestorePayload(s);
          if (!existingServiceIds.has(cleanId) || force) {
            await upsertFirestoreDoc('services', cleanId, payload);
          }
        }

        const existingSkillIds = new Set(existingSkillsSnap.docs.map((d) => d.id));
        const cachedSkills = await readCache<Skill[]>(LOCAL_KEYS.skills, defaultSkills);
        const skillSeedSource = cachedSkills.length > 0 ? cachedSkills : defaultSkills;
        for (const sk of skillSeedSource) {
          if (deletedSkills.has(sk.id)) continue;
          const { cleanId, payload } = buildSkillFirestorePayload(sk);
          if (!existingSkillIds.has(cleanId) || force) {
            await upsertFirestoreDoc('skills', cleanId, payload);
          }
        }

        const existingExpIds = new Set(existingExpSnap.docs.map((d) => d.id));
        const cachedExp = await readCache<Experience[]>(LOCAL_KEYS.experience, defaultExperiences);
        const expSeedSource = cachedExp.length > 0 ? cachedExp : defaultExperiences;
        for (const ex of expSeedSource) {
          if (deletedExp.has(ex.id)) continue;
          const { cleanId, payload } = buildExperienceFirestorePayload(ex);
          if (!existingExpIds.has(cleanId) || force) {
            await upsertFirestoreDoc('experience', cleanId, payload);
          }
        }

        const existingTestIds = new Set(existingTestsSnap.docs.map((d) => d.id));
        const cachedTests = await readCache<Testimonial[]>(LOCAL_KEYS.testimonials, defaultTestimonials);
        const testSeedSource = cachedTests.length > 0 ? cachedTests : defaultTestimonials;
        for (const t of testSeedSource) {
          if (deletedTests.has(t.id)) continue;
          const { cleanId, payload } = buildTestimonialFirestorePayload(t);
          if (!existingTestIds.has(cleanId) || force) {
            await upsertFirestoreDoc('testimonials', cleanId, payload);
          }
        }

        await writeDeletedMeta({ ...meta, seeded: true });

        return {
          success: true,
          message: 'Successfully synced all portfolio data to Firebase Firestore for live real-time delivery!'
        };
      } catch (e: any) {
        console.error('Seed error:', e);
        return {
          success: false,
          message: e?.message || 'Failed to sync portfolio data to Firestore.'
        };
      } finally {
        autoSeedPromise = null;
      }
    };

    autoSeedPromise = runner();
    return autoSeedPromise;
  },

  // SETTINGS
  async getSettings(): Promise<WebsiteSettings> {
    if (firestoreInstance) {
      try {
        const snap = await getDoc(doc(firestoreInstance, 'settings', 'general'));
        if (snap.exists()) {
          const remote = normalizeDocData<WebsiteSettings & { updatedAt?: string }>(snap.data(), 'general');
          const merged = { ...defaultSettings, ...remote, email: getPublicEmail(remote.email) };
          await writeCache(LOCAL_KEYS.settings, merged);
          return merged;
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, 'settings/general');
      }
    }
    const local = await readCache<WebsiteSettings>(LOCAL_KEYS.settings, defaultSettings);
    return { ...defaultSettings, ...local, email: getPublicEmail(local.email) };
  },

  subscribeSettings(onUpdate: (settings: WebsiteSettings) => void): Unsubscribe {
    if (!firestoreInstance) return () => {};
    const docRef = doc(firestoreInstance, 'settings', 'general');
    return onSnapshot(
      docRef,
      (snap) => {
        if (snap.exists()) {
          const remote = normalizeDocData<WebsiteSettings>(snap.data(), 'general');
          const merged = { ...defaultSettings, ...remote, email: getPublicEmail(remote.email) };
          void writeCache(LOCAL_KEYS.settings, merged);
          onUpdate(merged);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'settings/general');
      }
    );
  },

  async saveSettings(settings: WebsiteSettings): Promise<void> {
    ensureAdminAuthOrThrow();
    const payload = buildSettingsFirestorePayload(settings);

    if (firestoreInstance) {
      await upsertFirestoreDoc('settings', 'general', payload);
    }

    await writeCache(LOCAL_KEYS.settings, { ...defaultSettings, ...payload, updatedAt: new Date().toISOString() });
    emitDataSync('settings');
  },

  // PROJECTS
  async getProjects(): Promise<Project[]> {
    const meta = await readRemoteDeletedMeta();
    const deletedSet = new Set<string>(meta.deletedProjectIds);

    if (firestoreInstance) {
      try {
        const snap = await getDocs(collection(firestoreInstance, 'projects'));
        if (!snap.empty || meta.seeded) {
          const remoteList = snap.docs
            .map((d) => normalizeDocData<Project>(d.data(), d.id))
            .filter((p) => !isSkippedProject(p, deletedSet));
          const sorted = sortProjects(remoteList);
          await writeCache(LOCAL_KEYS.projects, sorted);
          return sorted;
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, 'projects');
      }
    }

    const fallbackList = isFirebaseConfigured()
      ? defaultProjects.filter((p) => !isSkippedProject(p, deletedSet))
      : await readCache<Project[]>(
          LOCAL_KEYS.projects,
          defaultProjects.filter((p) => !isSkippedProject(p, deletedSet))
        );
    return sortProjects(fallbackList.filter((p) => !isSkippedProject(p, deletedSet)));
  },

  subscribeProjects(onUpdate: (projects: Project[]) => void): Unsubscribe {
    if (!firestoreInstance) return () => {};
    let latestDocs: Project[] | null = null;
    let latestMeta: DeletedRecordsMeta | null = null;

    const emit = () => {
      if (latestDocs === null) return;
      const meta = latestMeta || EMPTY_META;
      const deletedSet = new Set<string>(meta.deletedProjectIds);
      if (latestDocs.length > 0 || meta.seeded) {
        const filtered = sortProjects(latestDocs.filter((p) => !isSkippedProject(p, deletedSet)));
        void writeCache(LOCAL_KEYS.projects, filtered);
        onUpdate(filtered);
      } else {
        const defaults = sortProjects(defaultProjects.filter((p) => !isSkippedProject(p, deletedSet)));
        onUpdate(defaults);
      }
    };

    const unsubMeta = onSnapshot(
      doc(firestoreInstance, 'settings', 'deleted_records'),
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          latestMeta = {
            ...EMPTY_META,
            deletedProjectIds: Array.isArray(data.deletedProjectIds) ? data.deletedProjectIds : [],
            deletedServiceIds: Array.isArray(data.deletedServiceIds) ? data.deletedServiceIds : [],
            deletedSkillIds: Array.isArray(data.deletedSkillIds) ? data.deletedSkillIds : [],
            deletedExperienceIds: Array.isArray(data.deletedExperienceIds) ? data.deletedExperienceIds : [],
            deletedTestimonialIds: Array.isArray(data.deletedTestimonialIds) ? data.deletedTestimonialIds : [],
            deletedEnquiryIds: Array.isArray(data.deletedEnquiryIds) ? data.deletedEnquiryIds : [],
            seeded: !!data.seeded,
          };
          void writeCache(LOCAL_KEYS.deletedRecordsMeta, latestMeta);
        } else {
          latestMeta = EMPTY_META;
        }
        emit();
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'settings/deleted_records');
      }
    );

    const unsubCol = onSnapshot(
      collection(firestoreInstance, 'projects'),
      (snap) => {
        latestDocs = snap.docs.map((d) => normalizeDocData<Project>(d.data(), d.id));
        emit();
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'projects');
      }
    );

    return () => {
      unsubMeta();
      unsubCol();
    };
  },

  async saveProject(project: Project): Promise<void> {
    ensureAdminAuthOrThrow();

    if (firestoreInstance) {
      await this.seedAllToFirestore(false);
    }

    const compressedCover = await compressDataUrlIfOversized((project.image || '').trim(), 160_000);
    const compressedGallery = Array.isArray(project.gallery)
      ? await Promise.all(project.gallery.map((img) => compressDataUrlIfOversized(img, 140_000)))
      : undefined;

    const prepared: Project = {
      ...project,
      image: compressedCover || '/images/topfashion.jpg',
      gallery: compressedGallery,
    };
    const { cleanId, payload } = buildProjectFirestorePayload(prepared);

    const meta = await readRemoteDeletedMeta();
    const updatedDeletedProjects = meta.deletedProjectIds.filter(
      (d) => d !== cleanId && d !== payload.slug
    );

    if (firestoreInstance) {
      await upsertFirestoreDoc('projects', cleanId, payload);
      await writeDeletedMeta({
        ...meta,
        deletedProjectIds: updatedDeletedProjects,
        seeded: true,
      });
    }

    const localProjects = await readCache<Project[]>(LOCAL_KEYS.projects, []);
    const localObj: Project = {
      ...prepared,
      ...payload,
      createdAt: prepared.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const idx = localProjects.findIndex((p) => p.id === cleanId || p.slug === payload.slug);
    const nextList =
      idx >= 0
        ? localProjects.map((p, i) => (i === idx ? localObj : p))
        : [localObj, ...localProjects];
    await writeCache(LOCAL_KEYS.projects, sortProjects(nextList));
    await writeCache(LOCAL_KEYS.deletedProjects, updatedDeletedProjects);
    emitDataSync('projects');
  },

  async deleteProject(id: string): Promise<void> {
    ensureAdminAuthOrThrow();
    const normId = (id || '').trim();
    if (!normId) return;

    if (firestoreInstance) {
      await this.seedAllToFirestore(false);
    }

    const meta = await readRemoteDeletedMeta();
    const cached = await readCache<Project[]>(LOCAL_KEYS.projects, []);
    const target =
      cached.find((p) => p.id === normId || p.slug === normId) ||
      defaultProjects.find((p) => p.id === normId || p.slug === normId);

    const deletedSet = new Set<string>(meta.deletedProjectIds);
    deletedSet.add(normId);
    if (target?.id) deletedSet.add(target.id);
    if (target?.slug) deletedSet.add(target.slug);
    const updatedDeleted = Array.from(deletedSet);

    if (firestoreInstance) {
      try {
        await deleteDoc(doc(firestoreInstance, 'projects', normId));
        if (target?.slug && target.slug !== normId) {
          await deleteDoc(doc(firestoreInstance, 'projects', target.slug));
        }
        if (target?.id && target.id !== normId) {
          await deleteDoc(doc(firestoreInstance, 'projects', target.id));
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `projects/${normId}`);
      }
      await writeDeletedMeta({
        ...meta,
        deletedProjectIds: updatedDeleted,
        seeded: true,
      });
    }

    const filtered = cached.filter(
      (p) =>
        p.id !== normId &&
        p.slug !== normId &&
        (target ? p.id !== target.id && p.slug !== target.slug : true)
    );
    await writeCache(LOCAL_KEYS.projects, filtered);
    await writeCache(LOCAL_KEYS.deletedProjects, updatedDeleted);
    emitDataSync('projects');
  },

  // SERVICES
  async getServices(): Promise<Service[]> {
    const meta = await readRemoteDeletedMeta();
    const deletedSet = new Set<string>(meta.deletedServiceIds);

    if (firestoreInstance) {
      try {
        const snap = await getDocs(collection(firestoreInstance, 'services'));
        if (!snap.empty || meta.seeded) {
          const list = snap.docs
            .map((d) => normalizeDocData<Service>(d.data(), d.id))
            .filter((s) => !deletedSet.has(s.id) && !deletedSet.has(s.slug))
            .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
          await writeCache(LOCAL_KEYS.services, list);
          return list;
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, 'services');
      }
    }

    const fallback = isFirebaseConfigured()
      ? defaultServices
      : await readCache<Service[]>(LOCAL_KEYS.services, defaultServices);
    return fallback
      .filter((s) => !deletedSet.has(s.id) && !deletedSet.has(s.slug))
      .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  },

  subscribeServices(onUpdate: (services: Service[]) => void): Unsubscribe {
    if (!firestoreInstance) return () => {};
    let latestDocs: Service[] | null = null;
    let latestMeta: DeletedRecordsMeta | null = null;

    const emit = () => {
      if (latestDocs === null) return;
      const meta = latestMeta || EMPTY_META;
      const deletedSet = new Set<string>(meta.deletedServiceIds);
      if (latestDocs.length > 0 || meta.seeded) {
        const filtered = latestDocs
          .filter((s) => !deletedSet.has(s.id) && !deletedSet.has(s.slug))
          .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
        void writeCache(LOCAL_KEYS.services, filtered);
        onUpdate(filtered);
      } else {
        onUpdate(
          defaultServices
            .filter((s) => !deletedSet.has(s.id) && !deletedSet.has(s.slug))
            .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
        );
      }
    };

    const unsubMeta = onSnapshot(
      doc(firestoreInstance, 'settings', 'deleted_records'),
      (snap) => {
        latestMeta = snap.exists() ? { ...EMPTY_META, ...(snap.data() as Partial<DeletedRecordsMeta>) } : EMPTY_META;
        emit();
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'settings/deleted_records');
      }
    );

    const unsubCol = onSnapshot(
      collection(firestoreInstance, 'services'),
      (snap) => {
        latestDocs = snap.docs.map((d) => normalizeDocData<Service>(d.data(), d.id));
        emit();
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'services');
      }
    );

    return () => {
      unsubMeta();
      unsubCol();
    };
  },

  async saveService(service: Service): Promise<void> {
    ensureAdminAuthOrThrow();
    if (firestoreInstance) await this.seedAllToFirestore(false);

    const { cleanId, payload } = buildServiceFirestorePayload(service);
    const meta = await readRemoteDeletedMeta();
    const updatedDeleted = meta.deletedServiceIds.filter((d) => d !== cleanId && d !== payload.slug);

    if (firestoreInstance) {
      await upsertFirestoreDoc('services', cleanId, payload);
      await writeDeletedMeta({ ...meta, deletedServiceIds: updatedDeleted, seeded: true });
    }

    const list = await readCache<Service[]>(LOCAL_KEYS.services, []);
    const localItem = { ...service, ...payload } as Service;
    const idx = list.findIndex((s) => s.id === cleanId || s.slug === payload.slug);
    const updated = idx >= 0 ? list.map((s, i) => (i === idx ? localItem : s)) : [...list, localItem];
    updated.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
    await writeCache(LOCAL_KEYS.services, updated);
    emitDataSync('services');
  },

  async deleteService(id: string): Promise<void> {
    ensureAdminAuthOrThrow();
    if (firestoreInstance) await this.seedAllToFirestore(false);

    const meta = await readRemoteDeletedMeta();
    const updatedDeleted = Array.from(new Set([...meta.deletedServiceIds, id]));

    if (firestoreInstance) {
      try {
        await deleteDoc(doc(firestoreInstance, 'services', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `services/${id}`);
      }
      await writeDeletedMeta({ ...meta, deletedServiceIds: updatedDeleted, seeded: true });
    }

    const list = await readCache<Service[]>(LOCAL_KEYS.services, []);
    await writeCache(LOCAL_KEYS.services, list.filter((s) => s.id !== id && s.slug !== id));
    emitDataSync('services');
  },

  async syncMissingDefaultServices(): Promise<{ added: number; message: string }> {
    ensureAdminAuthOrThrow();
    const meta = await readRemoteDeletedMeta();
    const deletedSet = new Set<string>(meta.deletedServiceIds);
    let added = 0;

    if (firestoreInstance) {
      try {
        const existingSnap = await getDocs(collection(firestoreInstance, 'services'));
        const existingIds = new Set(existingSnap.docs.map((d) => d.id));
        const existingSlugs = new Set(
          existingSnap.docs.map((d) => String(d.data()?.slug || '')).filter(Boolean)
        );
        for (const s of defaultServices) {
          if (deletedSet.has(s.id) || deletedSet.has(s.slug)) continue;
          if (!existingIds.has(s.id) && !existingSlugs.has(s.slug)) {
            const { cleanId, payload } = buildServiceFirestorePayload(s);
            await upsertFirestoreDoc('services', cleanId, payload);
            added += 1;
          }
        }
        await writeDeletedMeta({ ...meta, seeded: true });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, 'services');
      }
    }

    emitDataSync('services');
    return {
      added,
      message: added > 0
        ? `Added ${added} new service ${added === 1 ? 'category' : 'categories'} to the live catalog.`
        : 'All default service categories are already in your live catalog.'
    };
  },

  // SKILLS
  async getSkills(): Promise<Skill[]> {
    const meta = await readRemoteDeletedMeta();
    const deletedSet = new Set<string>(meta.deletedSkillIds);

    if (firestoreInstance) {
      try {
        const snap = await getDocs(collection(firestoreInstance, 'skills'));
        if (!snap.empty || meta.seeded) {
          const list = snap.docs
            .map((d) => normalizeDocData<Skill>(d.data(), d.id))
            .filter((s) => !deletedSet.has(s.id))
            .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
          await writeCache(LOCAL_KEYS.skills, list);
          return list;
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, 'skills');
      }
    }

    const fallback = isFirebaseConfigured()
      ? defaultSkills
      : await readCache<Skill[]>(LOCAL_KEYS.skills, defaultSkills);
    return fallback.filter((s) => !deletedSet.has(s.id)).sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  },

  subscribeSkills(onUpdate: (skills: Skill[]) => void): Unsubscribe {
    if (!firestoreInstance) return () => {};
    let latestDocs: Skill[] | null = null;
    let latestMeta: DeletedRecordsMeta | null = null;

    const emit = () => {
      if (latestDocs === null) return;
      const meta = latestMeta || EMPTY_META;
      const deletedSet = new Set<string>(meta.deletedSkillIds);
      if (latestDocs.length > 0 || meta.seeded) {
        const filtered = latestDocs
          .filter((s) => !deletedSet.has(s.id))
          .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
        void writeCache(LOCAL_KEYS.skills, filtered);
        onUpdate(filtered);
      } else {
        onUpdate(defaultSkills.filter((s) => !deletedSet.has(s.id)).sort((a, b) => (a.order ?? 99) - (b.order ?? 99)));
      }
    };

    const unsubMeta = onSnapshot(
      doc(firestoreInstance, 'settings', 'deleted_records'),
      (snap) => {
        latestMeta = snap.exists() ? { ...EMPTY_META, ...(snap.data() as Partial<DeletedRecordsMeta>) } : EMPTY_META;
        emit();
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'settings/deleted_records');
      }
    );

    const unsubCol = onSnapshot(
      collection(firestoreInstance, 'skills'),
      (snap) => {
        latestDocs = snap.docs.map((d) => normalizeDocData<Skill>(d.data(), d.id));
        emit();
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'skills');
      }
    );

    return () => {
      unsubMeta();
      unsubCol();
    };
  },

  async saveSkill(skill: Skill): Promise<void> {
    ensureAdminAuthOrThrow();
    if (firestoreInstance) await this.seedAllToFirestore(false);

    const { cleanId, payload } = buildSkillFirestorePayload(skill);
    const meta = await readRemoteDeletedMeta();
    const updatedDeleted = meta.deletedSkillIds.filter((d) => d !== cleanId);

    if (firestoreInstance) {
      await upsertFirestoreDoc('skills', cleanId, payload);
      await writeDeletedMeta({ ...meta, deletedSkillIds: updatedDeleted, seeded: true });
    }

    const list = await readCache<Skill[]>(LOCAL_KEYS.skills, []);
    const localItem = { ...skill, ...payload } as Skill;
    const idx = list.findIndex((s) => s.id === cleanId);
    const updated = idx >= 0 ? list.map((s, i) => (i === idx ? localItem : s)) : [...list, localItem];
    updated.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
    await writeCache(LOCAL_KEYS.skills, updated);
    emitDataSync('skills');
  },

  async deleteSkill(id: string): Promise<void> {
    ensureAdminAuthOrThrow();
    if (firestoreInstance) await this.seedAllToFirestore(false);

    const meta = await readRemoteDeletedMeta();
    const updatedDeleted = Array.from(new Set([...meta.deletedSkillIds, id]));

    if (firestoreInstance) {
      try {
        await deleteDoc(doc(firestoreInstance, 'skills', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `skills/${id}`);
      }
      await writeDeletedMeta({ ...meta, deletedSkillIds: updatedDeleted, seeded: true });
    }

    const list = await readCache<Skill[]>(LOCAL_KEYS.skills, []);
    await writeCache(LOCAL_KEYS.skills, list.filter((s) => s.id !== id));
    emitDataSync('skills');
  },

  // EXPERIENCE
  async getExperience(): Promise<Experience[]> {
    const meta = await readRemoteDeletedMeta();
    const deletedSet = new Set<string>(meta.deletedExperienceIds);

    if (firestoreInstance) {
      try {
        const snap = await getDocs(collection(firestoreInstance, 'experience'));
        if (!snap.empty || meta.seeded) {
          const list = snap.docs
            .map((d) => normalizeDocData<Experience>(d.data(), d.id))
            .filter((e) => !deletedSet.has(e.id))
            .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
          await writeCache(LOCAL_KEYS.experience, list);
          return list;
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, 'experience');
      }
    }

    const fallback = isFirebaseConfigured()
      ? defaultExperiences
      : await readCache<Experience[]>(LOCAL_KEYS.experience, defaultExperiences);
    return fallback.filter((e) => !deletedSet.has(e.id)).sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  },

  subscribeExperience(onUpdate: (items: Experience[]) => void): Unsubscribe {
    if (!firestoreInstance) return () => {};
    let latestDocs: Experience[] | null = null;
    let latestMeta: DeletedRecordsMeta | null = null;

    const emit = () => {
      if (latestDocs === null) return;
      const meta = latestMeta || EMPTY_META;
      const deletedSet = new Set<string>(meta.deletedExperienceIds);
      if (latestDocs.length > 0 || meta.seeded) {
        const filtered = latestDocs
          .filter((e) => !deletedSet.has(e.id))
          .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
        void writeCache(LOCAL_KEYS.experience, filtered);
        onUpdate(filtered);
      } else {
        onUpdate(defaultExperiences.filter((e) => !deletedSet.has(e.id)).sort((a, b) => (a.order ?? 99) - (b.order ?? 99)));
      }
    };

    const unsubMeta = onSnapshot(
      doc(firestoreInstance, 'settings', 'deleted_records'),
      (snap) => {
        latestMeta = snap.exists() ? { ...EMPTY_META, ...(snap.data() as Partial<DeletedRecordsMeta>) } : EMPTY_META;
        emit();
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'settings/deleted_records');
      }
    );

    const unsubCol = onSnapshot(
      collection(firestoreInstance, 'experience'),
      (snap) => {
        latestDocs = snap.docs.map((d) => normalizeDocData<Experience>(d.data(), d.id));
        emit();
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'experience');
      }
    );

    return () => {
      unsubMeta();
      unsubCol();
    };
  },

  async saveExperience(exp: Experience): Promise<void> {
    ensureAdminAuthOrThrow();
    if (firestoreInstance) await this.seedAllToFirestore(false);

    const { cleanId, payload } = buildExperienceFirestorePayload(exp);
    const meta = await readRemoteDeletedMeta();
    const updatedDeleted = meta.deletedExperienceIds.filter((d) => d !== cleanId);

    if (firestoreInstance) {
      await upsertFirestoreDoc('experience', cleanId, payload);
      await writeDeletedMeta({ ...meta, deletedExperienceIds: updatedDeleted, seeded: true });
    }

    const list = await readCache<Experience[]>(LOCAL_KEYS.experience, []);
    const localItem = { ...exp, ...payload } as Experience;
    const idx = list.findIndex((e) => e.id === cleanId);
    const updated = idx >= 0 ? list.map((e, i) => (i === idx ? localItem : e)) : [...list, localItem];
    updated.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
    await writeCache(LOCAL_KEYS.experience, updated);
    emitDataSync('experience');
  },

  async deleteExperience(id: string): Promise<void> {
    ensureAdminAuthOrThrow();
    if (firestoreInstance) await this.seedAllToFirestore(false);

    const meta = await readRemoteDeletedMeta();
    const updatedDeleted = Array.from(new Set([...meta.deletedExperienceIds, id]));

    if (firestoreInstance) {
      try {
        await deleteDoc(doc(firestoreInstance, 'experience', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `experience/${id}`);
      }
      await writeDeletedMeta({ ...meta, deletedExperienceIds: updatedDeleted, seeded: true });
    }

    const list = await readCache<Experience[]>(LOCAL_KEYS.experience, []);
    await writeCache(LOCAL_KEYS.experience, list.filter((e) => e.id !== id));
    emitDataSync('experience');
  },

  // TESTIMONIALS
  async getTestimonials(): Promise<Testimonial[]> {
    const meta = await readRemoteDeletedMeta();
    const deletedSet = new Set<string>(meta.deletedTestimonialIds);

    if (firestoreInstance) {
      try {
        const snap = await getDocs(collection(firestoreInstance, 'testimonials'));
        if (!snap.empty || meta.seeded) {
          const list = snap.docs
            .map((d) => normalizeDocData<Testimonial>(d.data(), d.id))
            .filter((t) => !deletedSet.has(t.id));
          await writeCache(LOCAL_KEYS.testimonials, list);
          return list;
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, 'testimonials');
      }
    }

    const fallback = isFirebaseConfigured()
      ? defaultTestimonials
      : await readCache<Testimonial[]>(LOCAL_KEYS.testimonials, defaultTestimonials);
    return fallback.filter((t) => !deletedSet.has(t.id));
  },

  subscribeTestimonials(onUpdate: (items: Testimonial[]) => void): Unsubscribe {
    if (!firestoreInstance) return () => {};
    let latestDocs: Testimonial[] | null = null;
    let latestMeta: DeletedRecordsMeta | null = null;

    const emit = () => {
      if (latestDocs === null) return;
      const meta = latestMeta || EMPTY_META;
      const deletedSet = new Set<string>(meta.deletedTestimonialIds);
      if (latestDocs.length > 0 || meta.seeded) {
        const filtered = latestDocs.filter((t) => !deletedSet.has(t.id));
        void writeCache(LOCAL_KEYS.testimonials, filtered);
        onUpdate(filtered);
      } else {
        onUpdate(defaultTestimonials.filter((t) => !deletedSet.has(t.id)));
      }
    };

    const unsubMeta = onSnapshot(
      doc(firestoreInstance, 'settings', 'deleted_records'),
      (snap) => {
        latestMeta = snap.exists() ? { ...EMPTY_META, ...(snap.data() as Partial<DeletedRecordsMeta>) } : EMPTY_META;
        emit();
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'settings/deleted_records');
      }
    );

    const unsubCol = onSnapshot(
      collection(firestoreInstance, 'testimonials'),
      (snap) => {
        latestDocs = snap.docs.map((d) => normalizeDocData<Testimonial>(d.data(), d.id));
        emit();
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'testimonials');
      }
    );

    return () => {
      unsubMeta();
      unsubCol();
    };
  },

  async saveTestimonial(test: Testimonial): Promise<void> {
    ensureAdminAuthOrThrow();
    if (firestoreInstance) await this.seedAllToFirestore(false);

    const { cleanId, payload } = buildTestimonialFirestorePayload(test);
    const meta = await readRemoteDeletedMeta();
    const updatedDeleted = meta.deletedTestimonialIds.filter((d) => d !== cleanId);

    if (firestoreInstance) {
      await upsertFirestoreDoc('testimonials', cleanId, payload);
      await writeDeletedMeta({ ...meta, deletedTestimonialIds: updatedDeleted, seeded: true });
    }

    const list = await readCache<Testimonial[]>(LOCAL_KEYS.testimonials, []);
    const localItem = { ...test, ...payload } as Testimonial;
    const idx = list.findIndex((t) => t.id === cleanId);
    const updated = idx >= 0 ? list.map((t, i) => (i === idx ? localItem : t)) : [localItem, ...list];
    await writeCache(LOCAL_KEYS.testimonials, updated);
    emitDataSync('testimonials');
  },

  async deleteTestimonial(id: string): Promise<void> {
    ensureAdminAuthOrThrow();
    if (firestoreInstance) await this.seedAllToFirestore(false);

    const meta = await readRemoteDeletedMeta();
    const updatedDeleted = Array.from(new Set([...meta.deletedTestimonialIds, id]));

    if (firestoreInstance) {
      try {
        await deleteDoc(doc(firestoreInstance, 'testimonials', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `testimonials/${id}`);
      }
      await writeDeletedMeta({ ...meta, deletedTestimonialIds: updatedDeleted, seeded: true });
    }

    const list = await readCache<Testimonial[]>(LOCAL_KEYS.testimonials, []);
    await writeCache(LOCAL_KEYS.testimonials, list.filter((t) => t.id !== id));
    emitDataSync('testimonials');
  },

  // ENQUIRIES / CONTACT
  async getEnquiries(): Promise<Enquiry[]> {
    if (firestoreInstance) {
      if (!isAuthorizedAdminSession()) return [];
      try {
        const snap = await getDocs(collection(firestoreInstance, 'enquiries'));
        const list = snap.docs
          .map((d) => normalizeDocData<Enquiry>(d.data(), d.id))
          .sort((a, b) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime());
        await writeCache(LOCAL_KEYS.enquiries, list);
        return list;
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, 'enquiries');
      }
    }

    const deletedSet = new Set<string>(await readCache<string[]>(LOCAL_KEYS.deletedEnquiries, []));
    const localList = await readCache<Enquiry[] | null>(LOCAL_KEYS.enquiries, null);
    if (localList !== null) {
      return localList.filter((e) => !deletedSet.has(e.id));
    }
    return [];
  },

  subscribeEnquiries(onUpdate: (items: Enquiry[]) => void): Unsubscribe {
    if (!firestoreInstance || !isAuthorizedAdminSession()) return () => {};
    return onSnapshot(
      collection(firestoreInstance, 'enquiries'),
      (snap) => {
        const list = snap.docs
          .map((d) => normalizeDocData<Enquiry>(d.data(), d.id))
          .sort((a, b) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime());
        void writeCache(LOCAL_KEYS.enquiries, list);
        onUpdate(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'enquiries');
      }
    );
  },

  async submitEnquiry(data: Omit<Enquiry, 'id' | 'date' | 'status' | 'read'>): Promise<Enquiry> {
    const uniqueSuffix = Math.random().toString(36).slice(2, 7);
    const newEnquiry: Enquiry = {
      ...data,
      id: `enq-${Date.now()}-${uniqueSuffix}`,
      date: new Date().toISOString(),
      status: 'New',
      read: false
    };

    const payload = buildEnquiryCreatePayload(newEnquiry);

    if (firestoreInstance) {
      try {
        await setDoc(doc(firestoreInstance, 'enquiries', payload.id), {
          ...payload,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `enquiries/${payload.id}`);
      }
    } else {
      const current = await readCache<Enquiry[]>(LOCAL_KEYS.enquiries, []);
      await writeCache(LOCAL_KEYS.enquiries, [newEnquiry, ...current]);
    }
    emitDataSync('enquiries');
    return newEnquiry;
  },

  async updateEnquiryStatus(id: string, status: Enquiry['status'], read = true): Promise<void> {
    ensureAdminAuthOrThrow();
    if (firestoreInstance) {
      try {
        await setDoc(
          doc(firestoreInstance, 'enquiries', id),
          { status, read, updatedAt: serverTimestamp() },
          { merge: true }
        );
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `enquiries/${id}`);
      }
    }

    const list = await readCache<Enquiry[]>(LOCAL_KEYS.enquiries, []);
    const updated = list.map((item) => (item.id === id ? { ...item, status, read } : item));
    await writeCache(LOCAL_KEYS.enquiries, updated);
    emitDataSync('enquiries');
  },

  async deleteEnquiry(id: string): Promise<void> {
    ensureAdminAuthOrThrow();
    if (firestoreInstance) {
      try {
        await deleteDoc(doc(firestoreInstance, 'enquiries', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `enquiries/${id}`);
      }
    }

    const list = await readCache<Enquiry[]>(LOCAL_KEYS.enquiries, []);
    await writeCache(LOCAL_KEYS.enquiries, list.filter((e) => e.id !== id));
    emitDataSync('enquiries');
  },

  // IMAGE UPLOADER: Compresses & prepares image (base64 <= 140KB data URL or Firebase Storage URL)
  async uploadImage(file: File, folder = 'projects'): Promise<string> {
    if (storageInstance && isAuthorizedAdminSession()) {
      try {
        const fileRef = ref(storageInstance, `${folder}/${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.]/g, '_')}`);
        await uploadBytes(fileRef, file);
        return await getDownloadURL(fileRef);
      } catch (err) {
        console.warn('Storage upload unavailable, compressing image cleanly:', err);
      }
    }

    return compressImageFileToDataUrl(file);
  }
};
