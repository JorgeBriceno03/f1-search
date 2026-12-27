export interface MediaWikiResponse {

    query?: {

        pages: Record<string, {

            title: string;

            thumbnail?: {
                source: string;
                width: number;
                height: number;
            };

        }>;

    };

}