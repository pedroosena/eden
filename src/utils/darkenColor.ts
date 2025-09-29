// src/utils/darkenColor.ts

// A função pSBC original é complexa, mas vamos tipar a função de exportação.

/**
 * Função interna para alterar o brilho de uma cor hexadecimal (HEX).
 * Implementação complexa.
 */
function pSBC(p: number, c0: string, c1?: string, l?: any) {
  let r, g, b, P, f, t, h, i = parseInt, m = Math.round, a = typeof(c1) == "string";
  if (typeof(p) != "number" || p < -1 || p > 1 || typeof(c0) != "string" || (c0[0] != 'r' && c0[0] != '#') || (c1 && !a)) return null;
  
  // Funções internas para manipulação de cores
  const pSBCr = (d: string) => {
    let n = d.length, x: any = {};
    if (n > 9) {
      [r, g, b, a] = (d = d.split(',')).map((v: string) => parseInt(v));
      a = a / 10000;
    } else {
      if (n == 8 || n == 6) {
        (x.r = parseInt(d.slice(0, 2), 16));
        (x.g = parseInt(d.slice(2, 4), 16));
        (x.b = parseInt(d.slice(4, 6), 16));
        (x.a = n == 8 ? parseInt(d.slice(6, 8), 16) / 255 : 1);
      } else if (n == 3 || n == 4) {
        (x.r = parseInt(d[0] + d[0], 16));
        (x.g = parseInt(d[1] + d[1], 16));
        (x.b = parseInt(d[2] + d[2], 16));
        (x.a = n == 4 ? parseInt(d[3] + d[3], 16) / 255 : 1);
      } else return null;
    }
    return x;
  };
  
  h = c0.length > 9 ? pSBCr(c0) : c0.length < 9 ? c0 : pSBCr(c0);
  if (!h) return null;
  if (l) [r, g, b] = (l = l.length > 9 ? pSBCr(l) : l.length < 9 ? l : pSBCr(l)).map((v: string) => parseInt(v));
  t = a ? c1 : c1 ? pSBCr(c1) : { r: 0, g: 0, b: 0, a: 1 };
  P = p < 0;
  f = P ? p * -1 : p;
  t = [
    m(i(h.r, 10) + (t.r - h.r) * f),
    m(i(h.g, 10) + (t.g - h.g) * f),
    m(i(h.b, 10) + (t.b - h.b) * f)
  ];
  return "rgb(" + t[0] + "," + t[1] + "," + t[2] + ")";
}

/**
 * Escurece ou clareia uma cor hexadecimal.
 * @param hex A cor HEX de base (ex: '#9BAA58').
 * @param amount O valor para alterar o brilho. Use um valor negativo para escurecer (ex: -0.15).
 * @returns A cor resultante em formato RGB (ex: 'rgb(82,106,93)').
 */
export const getDarkerColor = (hex: string, amount: number): string => {
    // A função pSBC aceita percentuais de -1 a 1. Usar um valor negativo escurece.
    // O 'null' é um valor de retorno da função pSBC, que deve ser tratado. 
    const result = pSBC(amount, hex);
    
    // Retorna a cor preta ou branca se o cálculo falhar (tratamento de erro básico)
    if (typeof result === 'string') {
        return result;
    }
    return amount < 0 ? 'rgb(0,0,0)' : 'rgb(255,255,255)'; 
}