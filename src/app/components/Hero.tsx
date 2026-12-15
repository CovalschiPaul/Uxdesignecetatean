import { useEffect, useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

type HeroProps = { searchQuery: string; onSearch: (query: string) => void };

const popularSearches = ["Programare pașaport", "Plată taxe", "Certificat naștere"];

export function Hero({ searchQuery, onSearch }: HeroProps) {
  const [query, setQuery] = useState(searchQuery);
  useEffect(() => { setQuery(searchQuery); }, [searchQuery]);
  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(query.trim());
    document.getElementById("servicii")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const choosePopularSearch = (term: string) => {
    setQuery(term);
    onSearch(term);
    document.getElementById("servicii")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white">
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <div className="absolute left-0 top-0 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 translate-x-1/2 translate-y-1/2 rounded-full bg-white blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Toate serviciile publice într-un singur loc
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-blue-100 sm:text-xl">
            Descoperă serviciile de care ai nevoie și vezi ce informații ar trebui să pregătești înainte de a continua.
          </p>
          <form onSubmit={submitSearch} className="mx-auto flex max-w-2xl items-center overflow-hidden rounded-2xl bg-white shadow-2xl">
            <Search className="ml-6 h-6 w-6 shrink-0 text-gray-400" aria-hidden="true" />
            <label htmlFor="service-search" className="sr-only">Caută un serviciu public</label>
            <Input id="service-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)}
              placeholder="Cu ce te putem ajuta astăzi?"
              className="w-full border-0 px-4 py-6 text-lg text-gray-900 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0" />
            <Button type="submit" size="lg" className="m-1.5 rounded-xl bg-blue-600 px-8 py-6 text-white hover:bg-blue-700">Caută</Button>
          </form>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="text-sm text-blue-100">Căutări populare:</span>
            {popularSearches.map((term) => (
              <button key={term} type="button" onClick={() => choosePopularSearch(term)}
                className="rounded px-1 text-sm font-medium text-white underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
