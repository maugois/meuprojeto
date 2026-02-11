import Link from "next/link";

export default function NotFound() {
    return (
        <div>
            <h2>Página não encontrada</h2>
            <div>
                <Link href="/">Voltar à página inicial</Link>
            </div>
        </div>
    )
}