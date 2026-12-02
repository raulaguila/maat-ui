"use client";
import { createContext, useContext, type ElementType, type ReactNode } from "react";

export interface FamilyLabels {
  close: string;
  rows: string;
  of: string;
  previous: string;
  next: string;
  noChoices?: string;
  hidePassword?: string;
  showPassword?: string;
  cancel?: string;
  confirm?: string;
  confirming?: string;
  confirmFailed?: string;
  errorTitle?: string;
  errorDescription?: string;
  retry?: string;
  goHome?: string;
  pageNotFound?: string;
  pageNotFoundDescription?: string;
  save?: string;
  discard?: string;
  keepEditing?: string;
  unsaved?: string;
  discardTitle?: string;
  discardChanges?: string;
  selection?: string;
  selectedOne?: string;
  selectedMany?: string;
  clearSelection?: string;
  accountMenu?: string;
  profile?: string;
  shortcuts?: string;
  logout?: string;
  notifications?: string;
  /** "{count}" is replaced by the number. */
  notificationsUnread?: string;
  themeToDark?: string;
  themeToLight?: string;
  breadcrumb?: string;
  passwordStrength?: string;
  passwordWeak?: string;
  passwordFair?: string;
  passwordGood?: string;
  passwordStrong?: string;
  sessions?: string;
  device?: string;
  ip?: string;
  lastSeen?: string;
  thisDevice?: string;
  unknownDevice?: string;
  revoke?: string;
  revokeOthers?: string;
  revokeOthersDescription?: string;
  revokeFailed?: string;
  /** "{n}" is replaced by the number of sessions. */
  sessionsAll?: string;
  sessionsFewer?: string;
  twoStepLogin?: string;
  passwordsMismatch?: string;
  backToLogin?: string;
  email?: string;
}

/** Portuguese, the library's default language. */
export const familyLabelsPtBR: Required<FamilyLabels> = {
  close: "Fechar", rows: "Linhas", of: "de", previous: "Página anterior", next: "Próxima página",
  noChoices: "Nenhuma opção encontrada.", hidePassword: "Ocultar senha", showPassword: "Mostrar senha",
  cancel: "Cancelar", confirm: "Confirmar", confirming: "Aguarde…", confirmFailed: "Não foi possível concluir a ação.",
  errorTitle: "Algo deu errado", errorDescription: "Os dados não puderam ser carregados.", retry: "Tentar de novo",
  goHome: "Ir para o início", pageNotFound: "Página não encontrada", pageNotFoundDescription: "O endereço não existe ou mudou.",
  save: "Salvar", discard: "Descartar", keepEditing: "Continuar editando", unsaved: "Alterações não salvas",
  discardTitle: "Descartar alterações?", discardChanges: "Há alterações não salvas. Descartar e fechar?",
  selection: "Seleção", selectedOne: "selecionado", selectedMany: "selecionados", clearSelection: "Limpar seleção",
  accountMenu: "Menu da conta", profile: "Perfil", shortcuts: "Atalhos", logout: "Sair",
  notifications: "Notificações", notificationsUnread: "Notificações, {count} por ler",
  themeToDark: "Mudar para tema escuro", themeToLight: "Mudar para tema claro", breadcrumb: "Caminho da página",
  passwordStrength: "Força da senha", passwordWeak: "Fraca", passwordFair: "Razoável", passwordGood: "Boa", passwordStrong: "Forte",
  sessions: "Sessões", device: "Dispositivo", ip: "IP", lastSeen: "Último acesso", thisDevice: "Este dispositivo",
  unknownDevice: "Dispositivo desconhecido", revoke: "Encerrar", revokeOthers: "Encerrar as outras",
  revokeOthersDescription: "Todas as sessões, exceto esta, serão encerradas.", revokeFailed: "Não foi possível encerrar a sessão.",
  sessionsAll: "Ver todas as {n} sessões", sessionsFewer: "Ver menos",
  twoStepLogin: "Login em duas etapas", passwordsMismatch: "As senhas não coincidem", backToLogin: "Voltar para o login",
  email: "e-mail",
};

export const familyLabelsEn: Required<FamilyLabels> = {
  close: "Close", rows: "Rows", of: "of", previous: "Previous page", next: "Next page",
  noChoices: "No options found.", hidePassword: "Hide password", showPassword: "Show password",
  cancel: "Cancel", confirm: "Confirm", confirming: "Please wait…", confirmFailed: "The action could not be completed.",
  errorTitle: "Something went wrong", errorDescription: "The data could not be loaded.", retry: "Try again",
  goHome: "Go to home", pageNotFound: "Page not found", pageNotFoundDescription: "The address does not exist or has moved.",
  save: "Save", discard: "Discard", keepEditing: "Keep editing", unsaved: "Unsaved changes",
  discardTitle: "Discard changes?", discardChanges: "You have unsaved changes. Discard and close?",
  selection: "Selection", selectedOne: "selected", selectedMany: "selected", clearSelection: "Clear selection",
  accountMenu: "Account menu", profile: "Profile", shortcuts: "Shortcuts", logout: "Sign out",
  notifications: "Notifications", notificationsUnread: "Notifications, {count} unread",
  themeToDark: "Switch to dark theme", themeToLight: "Switch to light theme", breadcrumb: "Page path",
  passwordStrength: "Password strength", passwordWeak: "Weak", passwordFair: "Fair", passwordGood: "Good", passwordStrong: "Strong",
  sessions: "Sessions", device: "Device", ip: "IP", lastSeen: "Last seen", thisDevice: "This device",
  unknownDevice: "Unknown device", revoke: "End", revokeOthers: "End the others",
  revokeOthersDescription: "Every session except this one will be ended.", revokeFailed: "The session could not be ended.",
  sessionsAll: "Show all {n} sessions", sessionsFewer: "Show fewer",
  twoStepLogin: "Two-step login", passwordsMismatch: "The passwords do not match", backToLogin: "Back to sign in",
  email: "email",
};

/** How the library renders an in-app link (Next's Link, for example); a plain <a> by default. */
export type FamilyLink = ElementType<{ href: string; className?: string; children?: ReactNode }>;

const Labels = createContext<FamilyLabels>(familyLabelsPtBR);
const Env = createContext<{ locale: string; link: FamilyLink }>({ locale: "pt-BR", link: "a" });

export function FamilyUIProvider({ labels, locale = "pt-BR", link = "a", children }: {
  labels: FamilyLabels;
  /** BCP 47 locale for dates and numbers. */
  locale?: string;
  link?: FamilyLink;
  children: ReactNode;
}) {
  return <Env.Provider value={{ locale, link }}><Labels.Provider value={labels}>{children}</Labels.Provider></Env.Provider>;
}
/** The host's labels; a key it leaves out falls back to Portuguese. */
export function useFamilyLabels(): Required<FamilyLabels> {
  const labels = useContext(Labels);
  const merged = { ...familyLabelsPtBR };
  for (const [k, v] of Object.entries(labels)) if (v !== undefined) (merged as Record<string, string>)[k] = v;
  return merged;
}
/** The host's locale and link component. */
export function useFamilyUI() { return useContext(Env); }
