import { mkdir, writeFile } from "node:fs/promises";

const BASE_URL =
    "https://raw.githubusercontent.com/f1db/f1db/main/src/assets/circuits/white";

const OUTPUT_DIR = "public/img/circuits";


const circuits: Record<string, string> = {

    albert_park: "melbourne-2",
    shanghai: "shanghai-1",
    suzuka: "suzuka-2",
    bahrain: "bahrain-1",
    jeddah: "jeddah-1",
    miami: "miami-1",
    villeneuve: "montreal-6",
    monaco: "monaco-6",
    catalunya: "catalunya-6",
    red_bull_ring: "spielberg-3",
    silverstone: "silverstone-8",
    spa: "spa-francorchamps-4",
    hungaroring: "hungaroring-3",
    zandvoort: "zandvoort-5",
    monza: "monza-7",
    madrid: "madring-1",
    madring: "madring-1",
    baku: "baku-1",
    marina_bay: "marina-bay-4",
    americas: "austin-1",
    rodriguez: "mexico-city-3",
    interlagos: "interlagos-2",
    vegas: "las-vegas-1",
    losail: "lusail-1",
    yas_marina: "yas-marina-2",
    sepang: "sepang-1",

};


const downloadCircuits = async () => {

    await mkdir(OUTPUT_DIR, { recursive: true });

    let downloaded = 0;
    let failed = 0;

    for (const [id, layout] of Object.entries(circuits)) {

        try {

            const response = await fetch(
                `${BASE_URL}/${layout}.svg`
            );

            if (!response.ok) {

                console.error(`Error descargando ${id}`);
                failed++;
                continue;

            }

            const svg = await response.text();

            await writeFile(
                `${OUTPUT_DIR}/${id}.svg`,
                svg
            );

            downloaded++;

            console.log(`Descargado: ${id}.svg`);

        } catch (error) {

            failed++;

            console.error(`Error en ${id}:`, error);

        }

    }

    console.log(`Descargados: ${downloaded}`);
    console.log(`Errores: ${failed}`);

};


downloadCircuits();