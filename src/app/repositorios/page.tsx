'use client';

import { useState, useEffect, use } from 'react';

interface DataProps {
  id: number;
  name: string;
  full_name: string;
  owner: {
    login: string;
    id: number;
    avatar_url: string;
    html_url: string;
  };
  html_url: string;
  description: string;
}

export default function Repositorios() {
    const [repos, setRepos] = useState<DataProps[]>([]);

    useEffect(() => {
        // async function getData() {
        //     const reponse = await fetch('https://api.github.com/users/maugois/repos');
        //     const data = await reponse.json();
        // }

        function getData() {
            fetch('https://api.github.com/users/maugois/repos')
            .then((response) => response.json())
            .then((data: DataProps[]) => setRepos(data));
        }

        getData();
    }, [])

    return (
        <>
        <div>
            <h1>Página repositórios</h1>

            {
                repos.map((item) => {
                return (
                    <div key={item.id}>
                    <strong>Repositório: </strong> <a>{item.name}</a>
                    <br /><br />
                    </div>
                );
                })
            }
        </div>
        </>
    )
}