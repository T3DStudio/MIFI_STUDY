
export interface ProductInfo
{
    id      : string;
    title   : string;
    category: string;
    price   : number;
}

export interface ProductCardProps 
{
    id      : string;
    title   : string;
    category: string;
    price   : number;
}

export type Status = "loading" | "ready" | "error";

export interface RequestStateProps
{
    url     : string;
    dataKey?: string;
    deps?   : unknown;
    children: (data: unknown, status: Status, error: string | null) => React.ReactNode;
}

export interface SearchFormProps
{
    defaultValue: string;
    onSearch    : (query: string) => void;
    onClear     : () => void;
}
