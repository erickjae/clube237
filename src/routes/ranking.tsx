import { createFileRoute } from '@tanstack/react-router';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import { ClubShell } from '@/components/club-shell';
import { CatalogView } from '@/components/catalog-view';
import { publicFilmFilters } from '@/services/catalog.functions';
import { catalogSearchSchema } from '@/lib/catalog-navigation';
import { pageHead } from '@/lib/metadata';

const filterOptions = queryOptions({ queryKey: ['film-filters'], queryFn: () => publicFilmFilters() });
export const Route = createFileRoute('/ranking')({
  validateSearch: (search: Record<string, unknown>) => catalogSearchSchema.parse({...search, recommend: '', sort: 'recent'}),
  head: () => pageHead('Ranking', 'Os 250 filmes mais bem avaliados do Clube237.'),
  loader: ({ context }) => context.queryClient.ensureQueryData(filterOptions),
  component: Ranking,
});
function Ranking() {
  const { data } = useSuspenseQuery(filterOptions);
  return <ClubShell><div className="container-club">
    <header className="page-heading"><p className="eyebrow">Os favoritos do clube</p><h1>Ranking</h1><p>Os 250 filmes mais bem avaliados do Clube237, pela média das notas dos membros.</p></header>
    <CatalogView filters={data} ranking />
  </div></ClubShell>;
}
