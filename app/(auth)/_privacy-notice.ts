/**
 * The privacy notice the register consent points at, in plain Portuguese.
 *
 * Generic in shape — the sections any LGPD notice carries, with the articles of
 * Lei nº 13.709/2018 they come from — but **specific in every claim**. A notice
 * copied from another product would promise things this one does not do, and a
 * consent to a document that misdescribes the product is not informed consent
 * (art. 9º). Change what the platform collects or shares, change this file.
 */
export type PrivacyNoticeSection = {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly items?: readonly string[];
};

export const PRIVACY_NOTICE_SECTIONS: readonly PrivacyNoticeSection[] = [
  {
    heading: 'O que é a LGPD',
    paragraphs: [
      'A Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018) define como empresas e serviços podem coletar, guardar e usar dados de pessoas no Brasil. Ela garante que você saiba o que é feito com seus dados e possa decidir sobre eles.',
    ],
  },
  {
    heading: 'Quais dados pedimos e para quê',
    paragraphs: [
      'No cadastro pedimos só o nome, o e-mail e uma senha. Eles servem para criar a conta, identificar você quando entrar e mostrar seu nome no app. A senha é guardada de forma protegida, nunca como texto legível.',
      'Seus dados não são vendidos nem usados para publicidade.',
    ],
  },
  {
    heading: 'Por que podemos usar esses dados',
    paragraphs: [
      'Porque você autoriza, marcando a caixa do cadastro (art. 7º, I). Sem essa autorização não é possível criar a conta, já que nome e e-mail são o mínimo para identificar você. Você pode retirar a autorização quando quiser (art. 8º, § 5º).',
    ],
  },
  {
    heading: 'Dados bancários',
    paragraphs: [
      'Nenhum dado bancário é lido no cadastro. Ler o seu extrato depende de outro consentimento, pelo Open Finance, que você aprova no próprio banco, tem prazo de validade e pode ser revogado a qualquer momento. Ao revogar, os dados derivados dele são apagados.',
    ],
  },
  {
    heading: 'Com quem os dados são compartilhados',
    paragraphs: [
      'A verificação de segurança do cadastro é feita pelo Cloudflare Turnstile, que analisa sinais do navegador para diferenciar pessoas de robôs.',
    ],
  },
  {
    heading: 'Por quanto tempo guardamos',
    paragraphs: [
      'Enquanto a conta existir. Ao excluir a conta, em Configurações, o cadastro e tudo o que foi derivado dele são apagados na hora.',
    ],
  },
  {
    heading: 'Seus direitos (art. 18)',
    paragraphs: ['A qualquer momento, você pode:'],
    items: [
      'confirmar se tratamos seus dados e ter acesso a eles;',
      'corrigir dados incompletos, errados ou desatualizados;',
      'pedir que dados desnecessários ou excessivos sejam anonimizados, bloqueados ou apagados;',
      'pedir a portabilidade dos seus dados para outro serviço;',
      'pedir que os dados tratados com a sua autorização sejam apagados;',
      'saber com quem seus dados foram compartilhados;',
      'saber que pode não autorizar, e o que acontece se não autorizar;',
      'retirar a autorização.',
    ],
  },
  {
    heading: 'Segurança e reclamações',
    paragraphs: [
      'Usamos medidas técnicas para proteger seus dados contra acessos não autorizados (art. 46).',
      'Este é um projeto acadêmico (TCC), em ambiente de demonstração. Se achar que seus direitos não foram respeitados, você pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD), em gov.br/anpd.',
    ],
  },
];
