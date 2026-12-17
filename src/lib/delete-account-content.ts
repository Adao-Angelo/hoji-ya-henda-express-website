/* Guia "Como eliminar a conta" — inglês (padrão) e português. */

import type { Lang } from "@/lib/privacy-content";


type GuideCopy = {
  nav: { label: string; href: string }[];
  cta: string;
  eyebrow: string;
  title: string;
  intro: string;
  badge: string;
  /* versão só em texto */
  textSections: { title: string; paragraphs?: string[]; list?: string[]; ordered?: boolean }[];
  helpTitle: string;
  helpText: string;
  emailLabel: string;
  privacyLink: string;
};

export const guide: Record<Lang, GuideCopy> = {
  en: {
    nav: [
      { label: "Home", href: "#" },
      { label: "About", href: "#beneficios" },
      { label: "Solutions", href: "#como-funciona" },
      { label: "Expansion", href: "#estilos" },
    ],
    cta: "Download now",
    eyebrow: "Help",
    title: "How to delete your account",
    intro:
      "You can delete your Hoji ya Henda Express account and its data directly in the app, at any time. Follow the guide below.",
    badge: "5 steps · less than a minute",
    textSections: [
      {
        title: "Steps to delete your account",
        ordered: true,
        list: [
          "Open the Hoji ya Henda Express app and sign in.",
          "Tap Profile in the bottom menu.",
          "Tap Delete account.",
          "Select the reason why you are leaving and tap Continue.",
          "Tap Delete to confirm.",
        ],
      },
      {
        title: "What gets deleted",
        paragraphs: [
          "When you delete your account, we delete or anonymize the personal data linked to it, including:",
        ],
        list: ["Your name", "Your phone number", "Your delivery addresses"],
      },
      {
        title: "What happens next",
        list: [
          "You are signed out and can no longer access the account.",
          "Your data is deleted or anonymized within a reasonable timeframe.",
          "Some data may be kept when the law requires it, or for legitimate business purposes.",
          "Deletion is permanent. To use the app again, you will need to create a new account.",
        ],
      },
      {
        title: "Before you delete",
        list: [
          "If you have an order on the way, we recommend waiting until it is delivered.",
          "If you only want to stop receiving promotions, you can turn off push notifications in your device settings instead.",
        ],
      },
    ],
    helpTitle: "Can’t access the app?",
    helpText:
      "If you can no longer sign in, email us with the name and phone number linked to your account and we will delete it for you.",
    emailLabel: "Email",
    privacyLink: "Read our Privacy Policy",
  },

  pt: {
    nav: [
      { label: "Home", href: "#" },
      { label: "Sobre", href: "#beneficios" },
      { label: "Soluções", href: "#como-funciona" },
      { label: "Expansão", href: "#estilos" },
    ],
    cta: "Baixar agora",
    eyebrow: "Ajuda",
    title: "Como eliminar a tua conta",
    intro:
      "Podes eliminar a tua conta Hoji ya Henda Express e os teus dados diretamente no aplicativo, a qualquer momento. Segue o guia abaixo.",
    badge: "5 passos · menos de um minuto",
    textSections: [
      {
        title: "Passos para eliminar a conta",
        ordered: true,
        list: [
          "Abre o aplicativo Hoji ya Henda Express e inicia sessão.",
          "Toca em Perfil no menu de baixo.",
          "Toca em Eliminar conta.",
          "Seleciona o motivo da saída e toca em Continuar.",
          "Toca em Eliminar para confirmar.",
        ],
      },
      {
        title: "O que é eliminado",
        paragraphs: [
          "Quando eliminas a conta, eliminamos ou anonimizamos os dados pessoais associados, incluindo:",
        ],
        list: ["O teu nome", "O teu número de telefone", "As tuas moradas de entrega"],
      },
      {
        title: "O que acontece a seguir",
        list: [
          "A sessão é terminada e deixas de ter acesso à conta.",
          "Os teus dados são eliminados ou anonimizados num prazo razoável.",
          "Alguns dados podem ser guardados quando a lei o exige, ou por motivos comerciais legítimos.",
          "A eliminação é definitiva. Para voltares a usar o aplicativo, terás de criar uma conta nova.",
        ],
      },
      {
        title: "Antes de eliminar",
        list: [
          "Se tens um pedido a caminho, recomendamos que esperes até ser entregue.",
          "Se só queres deixar de receber promoções, podes antes desativar as notificações push nas definições do dispositivo.",
        ],
      },
    ],
    helpTitle: "Não consegues aceder ao aplicativo?",
    helpText:
      "Se já não consegues iniciar sessão, envia-nos um email com o nome e o número de telefone associados à tua conta e nós eliminamo-la por ti.",
    emailLabel: "Email",
    privacyLink: "Lê a nossa Política de Privacidade",
  },
};
