import { useEffect, useState } from "react";

import type { RequestStateProps, Status } from '../types'

export default function RequestState({ url, dataKey, children, deps }: RequestStateProps) 
{
    const [data  , setData  ] = useState<unknown>(null);
    const [status, setStatus] = useState<Status>("loading");
    const [error , setError ] = useState<string | null>(null);

    useEffect(() => 
    {
        let cancelled = false;
        async function load() 
        {
            setStatus("loading");
            setError(null);
            try 
            {
                const response = await fetch(url);
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                const json = await response.json();
                const extracted = dataKey ? json[dataKey] : json;
                if (!cancelled) {
                    setData(extracted);
                    setStatus("ready");
                }
            } 
            catch (e: unknown) 
            {
                if (!cancelled) {
                    setError(e instanceof Error ? e.message : String(e));
                    setStatus("error");
                }
            }
        }
        void load();
        return () => { cancelled = true; };
    }, [url, dataKey, deps]);

    return <>{children(data, status, error)}</>;
}