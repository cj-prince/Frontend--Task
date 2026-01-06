import { useEffect, useMemo, useState } from "react";

type Section = {
  id: number;
  title: string;
  header: string;
  content: string;
};

type DataSourceItem = {
  id: number;
  author: string;
  date: string;
  text: string;
};

type ApiResponse = {
  sections: Section[];
  dataSource: DataSourceItem[];
  demographics: {
    label: string;
    value: string;
    trend: string;
  }[];
};

export function useSearch() {
  const [query, setQuery] = useState("");
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/dashboard");
        const json = await res.json();
        setData(json);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const results = useMemo(() => {
    if (!data) return null;
    if (!query) return data;

    const q = query.toLowerCase();

    return {
      sections: data.sections.filter(
        s =>
          s.title.toLowerCase().includes(q) ||
          s.header.toLowerCase().includes(q) ||
          s.content.toLowerCase().includes(q)
      ),
      dataSource: data.dataSource.filter(
        d =>
          d.author.toLowerCase().includes(q) ||
          d.text.toLowerCase().includes(q)
      ),
      demographics: data.demographics
    };
  }, [query, data]);

  return {
    query,
    setQuery,
    results,
    loading
  };
}
