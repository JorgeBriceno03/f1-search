export interface JolpicaSeason {

    season: string;
    url: string;

}

export interface JolpicaSeasonsResponse {

    MRData: {

        total: string;
        limit: string;
        offset: string;

        SeasonTable: {

            Seasons: JolpicaSeason[];

        };

    };

} 