import { useSearch } from "@/hooks/use-search";
import { DataSourceList }from "@/components/data-source-list";

function StackedSectionCard({
  title,
  subtitle,
  description,
}: {
  title?: string;
  subtitle?: string;
  description?: string;
}) {
  return (
    <div className="p-8 h-full flex flex-col justify-end min-h-80">
      <div className="relative w-full h-fit group ">
        <div
          aria-label={title ?? subtitle ?? 'Stacked section card'}
          className="w-full text-left relative z-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 group-hover:rotate-90 group-hover:w-[370px] group-hover:ml-9"
        >
          <div
            className="absolute inset-0 rounded-2xl border border-black/5 transition-all duration-500 ease-out transform-gpu 
                       rotate-[9deg] -translate-y-10 scale-[0.90] origin-bottom
                       group-hover:origin-bottom group-hover:w-full group-hover:h-auto group-hover:-translate-y-14 group-hover:mb-64"
            style={{ backgroundColor: '#50566b' }}
          />

          <div
            className="absolute inset-0 rounded-2xl border border-border-light transition-all duration-500 ease-out transform-gpu 
                       rotate-6 -translate-y-7 scale-[0.94] origin-bottom
                      group-hover:origin-bottom group-hover:w-full group-hover:h-auto group-hover:-translate-y-9 group-hover:mb-70"
            style={{ backgroundColor: '#efefff' }}
          />

          <div
            className="absolute inset-0 rounded-2xl bg-white border border-border-light transition-all duration-500 ease-out transform-gpu 
                       rotate-3 -translate-y-4 scale-[0.98] origin-bottom
                       group-hover:origin-bottom group-hover:w-full group-hover:h-auto group-hover:-translate-y-5 group-hover:mb-64"
          />

          <div
            className="relative z-10 rounded-2xl border border-border-light p-8 transition-all duration-500 ease-out shadow-lg transform-gpu
                       group-hover:shadow-2xl group-hover:-translate-y-2
                        group-hover:origin-bottom group-hover:h-auto
                       min-h-[180px] group-hover:min-w-[240px]"
            style={{
              background: 'linear-gradient(135deg, #e1dffd 0%, #ececf1 50%, #efeffc 100%)'
            }}
          >
            <div className="group-hover:-rotate-90 group-hover:origin-center group-hover:w-full group-hover:min-h-[350px] flex flex-col justify-center">
              <span className="text-sm font-semibold block mb-6 ">
                {title}
              </span>
              <h3 className="text-lg font-semibold mb-3 text-slate-900">
                {subtitle}
              </h3>
              <p className="text-sm leading-6 text-slate-600">
                {description}
              </p>
            </div>
            </div>
          </div>
        </div>
      </div>
  );
}

function SectionCard({
  title,
  subtitle,
  description,
  showChip = false
}: {
  title: string;
  subtitle: string;
  description: string;
  showChip?: boolean;
}) {
  return (
    <div className="h-full p-8 bg-white">
      <span className="text-sm font-semibold block mb-6 text-violet-60">
        {title}
      </span>

      <h3 className="text-lg font-semibold mb-3 text-foreground">
        {subtitle}
      </h3>

      <p className="text-sm leading-6 text-muted-foreground">
        {description}
      </p>
      
      {showChip && (
        <div className="mt-22">
          <span className="bg-indigo-50 text-indigo-600 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider border border-indigo-100">
            ✦ Chip
          </span>
        </div>
      )}
    </div>
  );
}

export default function ContentGrid() {
  const { results } = useSearch();

  return (
    <div className="max-w-[1200px] border border-border-light rounded-xl overflow-hidden bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr">
        {results?.sections.map((section, index) => {
          const isStacked = section.id === 2;
          const isFirstSection = section.id === 1;

          return (
            <div
              key={section.id}
              className={`
                border-border-light
                ${index % 2 === 0 ? "md:border-r" : ""}
                ${index < 2 ? "border-b" : ""}
                h-full
              `}
            >
              {isStacked ? (
                <StackedSectionCard
                  title={section.title}
                  subtitle={section.header}
                  description={section.content}
                />
              ) : (
                <SectionCard
                  title={section.title}
                  subtitle={section.header}
                  description={section.content}
                  showChip={isFirstSection}
                />
              )}
            </div>
          );
        })}

        <div className="md:border-l border-border-light h-full">
          <DataSourceList items={results?.dataSource} />
        </div>
      </div>
    </div>
  );
}