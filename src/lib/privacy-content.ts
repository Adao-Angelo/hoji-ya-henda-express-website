/* Política de Privacidade — textos em inglês (padrão) e português. */

export type Lang = "en" | "pt";

export type Block = { p: string } | { ul: string[] };

export type PolicySection = { title: string; blocks: Block[] };

export const CONTACT_EMAIL = "hojeyahendaexpress@gmail.com";
export const DEVELOPER = "Manilson Goveia";

type PolicyCopy = {
  nav: { label: string; href: string }[];
  cta: string;
  eyebrow: string;
  title: string;
  effective: string;
  intro: string;
  onThisPage: string;
  contactDeveloper: string;
  contactEmail: string;
  sections: PolicySection[];
};

export const policy: Record<Lang, PolicyCopy> = {
  en: {
    nav: [
      { label: "Home", href: "#" },
      { label: "About", href: "#beneficios" },
      { label: "Solutions", href: "#como-funciona" },
      { label: "Expansion", href: "#estilos" },
    ],
    cta: "Download now",
    eyebrow: "Legal",
    title: "Privacy Policy",
    effective: "Effective date: December 17, 2026",
    intro:
      "How we collect, use and protect your information when you use the Hoji ya Henda Express app.",
    onThisPage: "On this page",
    contactDeveloper: "Developer",
    contactEmail: "Email",
    sections: [
      {
        title: "Introduction",
        blocks: [
          {
            p: `This Privacy Policy explains how ${DEVELOPER} ("we", "us", or "our") collects, uses, shares, and protects information in connection with the Hoji ya Henda Express application available on iOS/Apple ("the App").`,
          },
          {
            p: "Buy your favourite products from the Hoji ya Henda market without leaving home with Hoji ya Henda Express. Browse the available products, add your favourites to the cart and place your orders in a simple, fast and convenient way. With Hoji ya Henda Express, you can:",
          },
          {
            ul: [
              "Browse the products available at the Hoji ya Henda market.",
              "Add your favourite products to the shopping cart.",
              "Place orders directly in the App.",
              "Receive your purchases through our delivery service.",
            ],
          },
          {
            p: "Hoji ya Henda Express brings the market closer to you, making your shopping more convenient and accessible. Hoji ya Henda Express: your shopping, at your door.",
          },
          {
            p: "By using the App you agree to the collection and use of information as described in this policy. If you do not agree, please do not use the App.",
          },
        ],
      },
      {
        title: "Information We Collect",
        blocks: [
          { p: "We may collect the following types of information:" },
          { ul: ["Name", "Phone number", "Physical address"] },
        ],
      },
      {
        title: "How We Use Your Information",
        blocks: [{ p: "We use the collected information for:" }, { ul: ["Other purposes"] }],
      },
      {
        title: "Data Sharing and Disclosure",
        blocks: [
          {
            p: "We do not sell, trade, or share your personal information with third parties, except as required by law.",
          },
        ],
      },
      {
        title: "Third-Party Services",
        blocks: [
          { p: "The App uses the following third-party services that may collect information:" },
          { ul: ["Other third-party services"] },
          {
            p: "Each third-party service operates under its own privacy policy. We encourage you to review their policies.",
          },
        ],
      },
      {
        title: "Permissions",
        blocks: [
          { p: "The App may request the following device permissions:" },
          {
            ul: [
              "Photos and media library — to access your media files",
              "Files and storage — to read or save files",
              "Background location — location access when the App is not in use",
              "Push notifications — to send you notifications",
            ],
          },
          {
            p: "Permissions are requested only when needed for specific features. You may revoke permissions at any time through your device settings, though this may affect App functionality.",
          },
        ],
      },
      {
        title: "Marketing Communications",
        blocks: [
          {
            p: "We may send you marketing or promotional communications through the following channels:",
          },
          { ul: ["Push notifications"] },
          { p: "You can opt out of marketing communications at any time by:" },
          {
            ul: [
              "Disabling push notifications in your device settings",
              "Contacting us at the email address below",
            ],
          },
        ],
      },
      {
        title: "Data Security",
        blocks: [
          {
            p: "We implement appropriate technical and organizational measures to protect your data, including encryption of data in transit using HTTPS/TLS protocols.",
          },
          {
            p: "However, no method of electronic transmission or storage is 100% secure. While we strive to protect your data, we cannot guarantee absolute security.",
          },
        ],
      },
      {
        title: "Data Retention",
        blocks: [
          {
            p: "We retain your personal data for as long as your account is active or as needed to provide you with our services. When you delete your account, we will delete or anonymize your data within a reasonable timeframe, unless retention is required by law.",
          },
        ],
      },
      {
        title: "Account Deletion",
        blocks: [
          {
            p: "You can delete your account and associated data directly within the App through the account settings.",
          },
          {
            p: "When you delete your account, we will delete or anonymize your personal data, except where we are required to retain it for legal or legitimate business purposes.",
          },
        ],
      },
      {
        title: "Children's Privacy",
        blocks: [
          {
            p: "The App is not directed at children under 13 (or under 16 in the EEA/UK). We do not knowingly collect personal information from children. If you believe a child has provided us with personal data, please contact us and we will delete it.",
          },
        ],
      },
      {
        title: "International Data Transfers",
        blocks: [
          {
            p: "Your data may be transferred to and processed in countries other than your country of residence. We take appropriate measures to ensure your data remains protected.",
          },
        ],
      },
      {
        title: "Your Rights",
        blocks: [
          {
            p: "Depending on your location, you may have the following rights regarding your personal data:",
          },
          {
            ul: [
              "Access the personal data we hold about you",
              "Request correction of inaccurate data",
              "Request deletion of your data",
              "Object to or restrict processing of your data",
              "Data portability (receive your data in a structured format)",
              "Withdraw consent at any time (where processing is based on consent)",
            ],
          },
          { p: "We will respond to your request within the timeframe required by applicable law." },
        ],
      },
      {
        title: "Changes to This Privacy Policy",
        blocks: [
          {
            p: "We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new Privacy Policy within the App or through other appropriate communication channels.",
          },
          {
            p: "We encourage you to review this Privacy Policy periodically for any changes. Changes are effective when they are posted. Your continued use of the App after changes are posted constitutes your acceptance of the updated policy.",
          },
        ],
      },
      {
        title: "Contact Us",
        blocks: [
          {
            p: "If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:",
          },
        ],
      },
    ],
  },

  pt: {
    nav: [
      { label: "Home", href: "#" },
      { label: "Sobre", href: "#beneficios" },
      { label: "Soluções", href: "#como-funciona" },
      { label: "Expansão", href: "#estilos" },
    ],
    cta: "Baixar agora",
    eyebrow: "Legal",
    title: "Política de Privacidade",
    effective: "Data de entrada em vigor: 17 de dezembro de 2026",
    intro:
      "Como recolhemos, usamos e protegemos as tuas informações quando usas o aplicativo Hoji ya Henda Express.",
    onThisPage: "Nesta página",
    contactDeveloper: "Programador",
    contactEmail: "Email",
    sections: [
      {
        title: "Introdução",
        blocks: [
          {
            p: `Esta Política de Privacidade explica como ${DEVELOPER} ("nós" ou "nosso") recolhe, usa, partilha e protege informações relacionadas com o aplicativo Hoji ya Henda Express disponível para iOS/Apple ("o Aplicativo").`,
          },
          {
            p: "Compra os teus produtos favoritos do mercado Hoji ya Henda sem sair de casa com o Hoji ya Henda Express. Explora os produtos disponíveis, adiciona os teus favoritos ao carrinho e faz as tuas encomendas de forma simples, rápida e prática. Com o Hoji ya Henda Express, podes:",
          },
          {
            ul: [
              "Explorar os produtos disponíveis no mercado Hoji ya Henda.",
              "Adicionar os teus produtos favoritos ao carrinho de compras.",
              "Fazer encomendas diretamente no Aplicativo.",
              "Receber as tuas compras através do nosso serviço de entrega.",
            ],
          },
          {
            p: "O Hoji ya Henda Express aproxima o mercado de ti, tornando as tuas compras mais cómodas e acessíveis. Hoji ya Henda Express: as tuas compras, à tua porta.",
          },
          {
            p: "Ao usar o Aplicativo, concordas com a recolha e o uso de informações conforme descrito nesta política. Se não concordares, não uses o Aplicativo.",
          },
        ],
      },
      {
        title: "Informações que recolhemos",
        blocks: [
          { p: "Podemos recolher os seguintes tipos de informação:" },
          { ul: ["Nome", "Número de telefone", "Morada"] },
        ],
      },
      {
        title: "Como usamos as tuas informações",
        blocks: [{ p: "Usamos as informações recolhidas para:" }, { ul: ["Outras finalidades"] }],
      },
      {
        title: "Partilha e divulgação de dados",
        blocks: [
          {
            p: "Não vendemos, trocamos nem partilhamos as tuas informações pessoais com terceiros, exceto quando exigido por lei.",
          },
        ],
      },
      {
        title: "Serviços de terceiros",
        blocks: [
          { p: "O Aplicativo usa os seguintes serviços de terceiros, que podem recolher informações:" },
          { ul: ["Outros serviços de terceiros"] },
          {
            p: "Cada serviço de terceiros funciona segundo a sua própria política de privacidade. Recomendamos que consultes essas políticas.",
          },
        ],
      },
      {
        title: "Permissões",
        blocks: [
          { p: "O Aplicativo pode pedir as seguintes permissões do dispositivo:" },
          {
            ul: [
              "Fotos e galeria — para aceder aos teus ficheiros multimédia",
              "Ficheiros e armazenamento — para ler ou guardar ficheiros",
              "Localização em segundo plano — acesso à localização quando o Aplicativo não está em uso",
              "Notificações push — para te enviar notificações",
            ],
          },
          {
            p: "As permissões só são pedidas quando são necessárias para funcionalidades específicas. Podes revogá-las a qualquer momento nas definições do dispositivo, embora isso possa afetar o funcionamento do Aplicativo.",
          },
        ],
      },
      {
        title: "Comunicações de marketing",
        blocks: [
          {
            p: "Podemos enviar-te comunicações de marketing ou promocionais através dos seguintes canais:",
          },
          { ul: ["Notificações push"] },
          { p: "Podes deixar de receber comunicações de marketing a qualquer momento:" },
          {
            ul: [
              "Desativando as notificações push nas definições do dispositivo",
              "Contactando-nos através do email indicado abaixo",
            ],
          },
        ],
      },
      {
        title: "Segurança dos dados",
        blocks: [
          {
            p: "Aplicamos medidas técnicas e organizacionais adequadas para proteger os teus dados, incluindo a encriptação dos dados em trânsito através dos protocolos HTTPS/TLS.",
          },
          {
            p: "No entanto, nenhum método de transmissão ou armazenamento eletrónico é 100% seguro. Embora nos esforcemos por proteger os teus dados, não podemos garantir segurança absoluta.",
          },
        ],
      },
      {
        title: "Conservação dos dados",
        blocks: [
          {
            p: "Guardamos os teus dados pessoais enquanto a tua conta estiver ativa ou enquanto forem necessários para te prestar os nossos serviços. Quando eliminas a tua conta, eliminamos ou anonimizamos os teus dados num prazo razoável, salvo quando a lei exigir a sua conservação.",
          },
        ],
      },
      {
        title: "Eliminação da conta",
        blocks: [
          {
            p: "Podes eliminar a tua conta e os dados associados diretamente no Aplicativo, nas definições da conta.",
          },
          {
            p: "Quando eliminas a tua conta, eliminamos ou anonimizamos os teus dados pessoais, exceto quando formos obrigados a conservá-los por motivos legais ou comerciais legítimos.",
          },
        ],
      },
      {
        title: "Privacidade das crianças",
        blocks: [
          {
            p: "O Aplicativo não se destina a crianças com menos de 13 anos (ou menos de 16 no EEE/Reino Unido). Não recolhemos intencionalmente informações pessoais de crianças. Se achares que uma criança nos forneceu dados pessoais, contacta-nos e iremos eliminá-los.",
          },
        ],
      },
      {
        title: "Transferências internacionais de dados",
        blocks: [
          {
            p: "Os teus dados podem ser transferidos e tratados em países diferentes do teu país de residência. Tomamos as medidas adequadas para garantir que os teus dados continuam protegidos.",
          },
        ],
      },
      {
        title: "Os teus direitos",
        blocks: [
          {
            p: "Dependendo da tua localização, podes ter os seguintes direitos sobre os teus dados pessoais:",
          },
          {
            ul: [
              "Aceder aos dados pessoais que temos sobre ti",
              "Pedir a correção de dados incorretos",
              "Pedir a eliminação dos teus dados",
              "Opor-te ao tratamento dos teus dados ou limitá-lo",
              "Portabilidade dos dados (receber os teus dados num formato estruturado)",
              "Retirar o consentimento a qualquer momento (quando o tratamento se baseia no consentimento)",
            ],
          },
          { p: "Responderemos ao teu pedido dentro do prazo exigido pela lei aplicável." },
        ],
      },
      {
        title: "Alterações a esta Política de Privacidade",
        blocks: [
          {
            p: "Podemos atualizar esta Política de Privacidade de tempos a tempos. Avisaremos de qualquer alteração importante publicando a nova Política de Privacidade no Aplicativo ou através de outros canais de comunicação adequados.",
          },
          {
            p: "Recomendamos que consultes esta Política de Privacidade periodicamente. As alterações entram em vigor quando são publicadas. Ao continuares a usar o Aplicativo depois da publicação das alterações, aceitas a política atualizada.",
          },
        ],
      },
      {
        title: "Contacta-nos",
        blocks: [
          {
            p: "Se tiveres perguntas, preocupações ou pedidos sobre esta Política de Privacidade ou sobre a forma como tratamos os dados, contacta-nos:",
          },
        ],
      },
    ],
  },
};
