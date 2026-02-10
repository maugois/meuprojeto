import { title } from "process";

export const metadata = {
    title: "Dashboard",
    description: "Página do painel do site"
}

export default function Dashboard({
    children,
}: { children: React.ReactNode}) {
    return (
        <>
            <h3>Header do dashboard</h3>
            <br />
            {children}
        </>
    )
}