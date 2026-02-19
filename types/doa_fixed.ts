export interface DoaItem {
  id: string;
  judul: string;
  arab: string;
  latin: string;
  terjemah: string;
  source: string;
  tag?: string;
}

export interface DoaCategory {
  id: string;
  name: string;
  slug: string;
}
