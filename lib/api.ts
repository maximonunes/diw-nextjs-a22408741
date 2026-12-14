// endereço base da API da DEISI Shop
export const API_URL = "https://deisishop.pw.deisi.ulusofona.pt";

// o campo image da API é relativo, por isso junta-se o domínio
export function imagemUrl(caminho: string) {
  return `${API_URL}${caminho}`;
}

// fetcher usado pelo useSWR, com tratamento de erros
export async function fetcher<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Erro ${res.status} ao obter ${url}`);
  }
  return res.json();
}
