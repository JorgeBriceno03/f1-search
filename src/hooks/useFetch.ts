import { useState, useEffect } from "react";


export const useFetch = <T>(fetcher: () => Promise<T>) => {

    const [data, setData] = useState<T | null>(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState<string | null>(null);


    useEffect(() => {

        let active = true;

        const loadData = async () => {

            setLoading(true);
            setError(null);
            setData(null);

            try {

                const result = await fetcher();

                if (active) {

                    setData(result);

                }

            } catch (error) {

                if (active) {

                    setError(
                        error instanceof Error
                            ? error.message
                            : "Error desconocido"
                    );

                }

            } finally {

                if (active) {

                    setLoading(false);

                }

            }

        };

        loadData();

        return () => {

            active = false;

        };

    }, [fetcher]);


    return { data, loading, error };

};