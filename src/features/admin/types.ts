import type { PostEditorDraft } from "../../shared/lib/cms";
import type { CategoryRow, PostRow, TagRow } from "../../shared/lib/supabase";
import type { InternalLinkTarget } from "./lib/siteNavLinks";
import type { TiptapToolbarLabels } from "./components/TiptapEditor";

export type AdminChromeCopy = {
  brand: string;
  posts: string;
  newPost: string;
  whatsapp: string;
  logout: string;
  backToSite: string;
  languageAria: string;
};

export type AdminWhatsappSettingsViewProps = {
  copy: {
    title: string;
    intro: string;
    enabled: string;
    enabledHint: string;
    phone: string;
    phoneHint: string;
    prefill: string;
    prefillHint: string;
    save: string;
    saving: string;
    saved: string;
    loading: string;
    loadError: string;
    phoneRequired: string;
    prefillTooLong: string;
  };
  loading: boolean;
  saving: boolean;
  error: string | null;
  notice: string | null;
  isEnabled: boolean;
  phoneNationalInput: string;
  prefill: string;
  onEnabledChange: (value: boolean) => void;
  onPhoneChange: (value: string) => void;
  onPrefillChange: (value: string) => void;
  onSave: () => void;
};

export type AdminLoginViewProps = {
  copy: {
    title: string;
    email: string;
    password: string;
    submit: string;
    missingConfig: string;
  };
  email: string;
  password: string;
  error: string | null;
  submitting: boolean;
  configured: boolean;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onSubmit: () => void;
};

export type AdminForbiddenViewProps = {
  title: string;
  body: string;
  backLogin: string;
  onBack: () => void;
};

export type AdminStatusFilter = "all" | "draft" | "published" | "scheduled" | "archived";

export type AdminPostsViewProps = {
  title: string;
  empty: string;
  loading: string;
  createLabel: string;
  filterLabel: string;
  columns: { title: string; status: string; updated: string; actions: string };
  statusLabels: Record<string, string>;
  statusFilter: AdminStatusFilter;
  statusFilters: { id: AdminStatusFilter; label: string }[];
  editLabel: string;
  deleteLabel: string;
  posts: PostRow[];
  loadingPosts: boolean;
  onStatusFilterChange: (id: AdminStatusFilter) => void;
  onCreate: () => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

export type AdminEditorViewProps = {
  copy: {
    titleNew: string;
    titleEdit: string;
    saving: string;
    back: string;
    slug: string;
    titleLabel: string;
    excerptLabel: string;
    bodyLabel: string;
    status: string;
    statusHint: string;
    featured: string;
    category: string;
    cover: string;
    uploadCover: string;
    clearCover: string;
    coverUrl: string;
    delete: string;
    statusDraft: string;
    statusPublished: string;
    statusScheduled: string;
    statusArchived: string;
    sectionPublish: string;
    sectionMeta: string;
    sectionCover: string;
    slugHint: string;
    viewOnSite: string;
    saveDraft: string;
    publish: string;
    saveScheduled: string;
    archive: string;
    publishedAt: string;
    publishedAtHint: string;
    scheduledAt: string;
    scheduledAtHint: string;
    tipTap: TiptapToolbarLabels;
  };
  isNew: boolean;
  draft: PostEditorDraft;
  categories: CategoryRow[];
  tags: TagRow[];
  internalLinkTargets: InternalLinkTarget[];
  saving: boolean;
  error: string | null;
  userId: string | null;
  coverPreview: string | null;
  viewOnSiteHref: string | null;
  publishedAtLocal: string;
  scheduledAtLocal: string;
  onChange: (patch: Partial<PostEditorDraft>) => void;
  onTitleChange: (value: string) => void;
  onSlugChange: (value: string) => void;
  onPublishedAtLocalChange: (value: string) => void;
  onScheduledAtLocalChange: (value: string) => void;
  onSaveDraft: () => void;
  onPublish: () => void;
  onSchedule: () => void;
  onArchive: () => void;
  onBack: () => void;
  onDelete: () => void;
  onUploadCover: (file: File) => void;
  onClearCover: () => void;
};
