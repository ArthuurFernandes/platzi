const PLACEHOLDER = 'https://placehold.co/640x480/101828/f8fafc?text=Platzi';

export function imagemSegura(valor: string | string[] | null | undefined): string {
  const imagem = Array.isArray(valor) ? valor[0] : valor;

  if (!imagem) {
    return PLACEHOLDER;
  }

  const limpa = String(imagem).replace('[', '').replace(']', '').replaceAll('"', '').trim();

  if (!limpa.startsWith('http')) {
    return PLACEHOLDER;
  }

  return limpa;
}

export function usarImagemReserva(evento: Event): void {
  const imagem = evento.target as HTMLImageElement;
  imagem.src = PLACEHOLDER;
}
