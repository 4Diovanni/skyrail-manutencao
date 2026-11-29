import { isRouteErrorResponse, useRouteError } from 'react-router-dom'

/**
 * Mostrada quando uma tela não abre (ex.: o arquivo da tela não carregou porque a internet caiu
 * antes de o app guardar tudo no aparelho). Os rascunhos continuam salvos no aparelho.
 */
export function ErroTela() {
  const erro = useRouteError()
  const naoEncontrada = isRouteErrorResponse(erro) && erro.status === 404
  return (
    <main className="login">
      <h1>{naoEncontrada ? 'Tela não encontrada' : 'Não foi possível abrir esta tela'}</h1>
      <p role="alert">
        {naoEncontrada
          ? 'O endereço não existe no app.'
          : 'Confira a internet e tente de novo. Seus rascunhos continuam salvos no aparelho.'}
      </p>
      <div className="acoes-politica">
        <button type="button" onClick={() => window.location.reload()}>Tentar de novo</button>
        <button type="button" className="sec" onClick={() => window.location.assign('/')}>Ir para o início</button>
      </div>
    </main>
  )
}
