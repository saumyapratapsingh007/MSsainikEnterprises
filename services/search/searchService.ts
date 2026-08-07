export interface SearchService {
  search(): Promise<unknown[]>;
}

export const searchService: SearchService = {
  async search() {
    throw new Error("Search service is not implemented.");
  },
};
