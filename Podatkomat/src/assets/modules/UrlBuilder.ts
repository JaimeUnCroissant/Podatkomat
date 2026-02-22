export class UrlBuilder
{
    private baseUrl : string = 'https://localhost:7177/api';
    public build(context: string, endpoint: string) : string
    {
        
        return `${this.baseUrl}/${context}/${endpoint}`;
    }
    public buildWithArg(context: string, endpoint: string, arg: string) : string
    {
        return `${this.baseUrl}/${context}/${endpoint}/${arg}`;
    }
    public buildWithQuery(context: string, endpoint: string, params: Record<string, string>): string {
        const query = new URLSearchParams(params).toString();
        return `${this.baseUrl}/${context}/${endpoint}?${query}`;
    }
}