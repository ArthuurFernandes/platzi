export interface Categoria {
  id: number;
  name: string;
  image: string;
  creationAt?: string;
  updatedAt?: string;
}

export interface Produto {
  id: number;
  title: string;
  slug?: string;
  price: number;
  description: string;
  category: Categoria;
  images: string[];
  creationAt?: string;
  updatedAt?: string;
}

export interface LoginResposta {
  access_token: string;
  refresh_token: string;
}

export interface Usuario {
  id: number;
  name: string;
  email: string;
  avatar: string;
  role: string;
}

export interface FiltrosProduto {
  busca: string;
  categoriaId: string;
  precoMin: number | null;
  precoMax: number | null;
}

export interface FiltrosCategoria {
  busca: string;
  somenteComImagem: boolean;
}
