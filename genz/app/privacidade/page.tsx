export const metadata = { title: "Política de privacidade" };

export default function PrivacidadePage() {
  return (
    <div className="container-genz max-w-2xl py-14 sm:py-20 prose">
      <h1 className="h-display text-3xl">Política de privacidade</h1>
      <div className="mt-6 space-y-4 text-sm text-ink/90">
        <p>Esta plataforma é mantida pelo Grêmio Estudantil GenZ da EEEP Irmã Ana Zélia da Fonseca.</p>
        <p>Ao enviar uma mensagem ou sugestão, você pode optar por se identificar ou enviar de forma anônima. Nome e turma são sempre opcionais.</p>
        <p>Os dados enviados são usados exclusivamente para que a equipe do Grêmio responda, avalie e organize sugestões, dúvidas e propostas — nunca são vendidos ou compartilhados com terceiros.</p>
        <p>Informações internas de atuação e presença dos integrantes ficam restritas à gestão administrativa e não são expostas publicamente.</p>
        <p>Dados pessoais (como telefone) dos integrantes do Grêmio não são divulgados nesta plataforma.</p>
        <p>Dúvidas sobre esta política podem ser enviadas pela página <a className="underline" href="/fale-conosco">Fale com o Grêmio</a>.</p>
      </div>
    </div>
  );
}
