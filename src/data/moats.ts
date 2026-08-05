export const MOATS = {
  nfe: {
    label: 'NF-e/NFS-e',
    icon: 'stamp',
    desc: 'Emissão de documento fiscal homologada na SEFAZ ou prefeitura, com certificado digital. Não é código, é compliance.'
  },
  pix: {
    label: 'Pix/pagamentos',
    icon: 'qr-code',
    desc: 'Processar pagamento, split e antifraude exige autorização do Banco Central. Você não vibecoda uma licença de instituição de pagamento.'
  },
  whatsapp: {
    label: 'WhatsApp API',
    icon: 'message-circle',
    desc: 'A API oficial do WhatsApp passa por um contrato de BSP com a Meta. Não tem prompt que assine esse contrato por você.'
  },
  openfinance: {
    label: 'Open Finance',
    icon: 'landmark',
    desc: 'Conexão bancária automática exige participação licenciada no Open Finance. O dado existe, mas a porta tem crachá.'
  },
  rede: {
    label: 'rede/integrações',
    icon: 'network',
    desc: 'Rede de dois lados, biblioteca de templates, contratos com transportadoras ou reputação de IP. Ativo acumulado não se prompta.'
  }
} as const;

export type MoatKey = keyof typeof MOATS;
export const MOAT_KEYS = Object.keys(MOATS) as [MoatKey, ...MoatKey[]];
