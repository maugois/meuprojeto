"use client";

import { useEffect } from "react";
import Link from "next/link";

const Error = ( {error, reset} : {error: Error, reset: () => void} ) => {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div>
            <h2>Erro ao carregar a página</h2>
            <div>
                <Link href="/">Voltar à página inicial</Link>
            </div>
        </div>
    )
}

export default Error;