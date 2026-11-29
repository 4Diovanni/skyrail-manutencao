/**
 * Política de uso do app (Anexo I, item 2c do contrato).
 *
 * Texto oficial fornecido pelo contratante (Cláusula 8.2), versão 1. Se o texto mudar:
 * troque SECOES e aumente VERSAO_POLITICA ('2', '3'...). Com a versão nova, todos aceitam
 * de novo no próximo acesso.
 */
export const VERSAO_POLITICA = '1'
export const TEXTO_PROVISORIO = false

export type SecaoPolitica = { titulo: string; paragrafos: string[] }

export const SECOES: SecaoPolitica[] = [
  {
    titulo: 'Política de uso do aplicativo',
    paragrafos: [
      'Ao acessar este aplicativo corporativo, você declara estar ciente e concordar integralmente com as políticas internas de segurança da informação da empresa, autorizando o uso, a coleta e o tratamento do seu nome, Registro de Empregado (RE) e assinatura digital, bem como concedendo acesso total aos seus dados vinculados à plataforma para fins operacionais e de auditoria.',
    ],
  },
]

/** Precisa mostrar a tela de aceite? Só quando a versão atual ainda não foi aceita. */
export function precisaAceitar(versaoAtual: string, versaoAceita: string | null): boolean {
  return versaoAceita !== versaoAtual
}

/** Chave do aceite guardado no aparelho, por pessoa (o app precisa abrir sem internet depois do aceite). */
export function chaveAceiteLocal(userId: string): string {
  return `skyrail:politica-aceita:${userId}`
}

/** "25/11/2026 às 17:42", no fuso de São Paulo. */
export function textoDataAceite(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  const fmt = (o: Intl.DateTimeFormatOptions) => d.toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', ...o })
  return `${fmt({ day: '2-digit', month: '2-digit', year: 'numeric' })} às ${fmt({ hour: '2-digit', minute: '2-digit' })}`
}
