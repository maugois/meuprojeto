import { OwnerRepo } from "@/components/OwnerRepo";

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

async function delayFetch(url: string, delay: number) {
  await new Promise((resolve) => setTimeout(resolve, delay));
  const response = await fetch(url, { next: { revalidate: 60 } });
  const data = await response.json();
  return data;
}

// async function getData() {
//   const response = await fetch('https://api.github.com/users/maugois/repos');
//   const data = await response.json();

//   return data;
// }

export default async function Home() {
  const data: DataProps[] = await delayFetch('https://api.github.com/users/maugois/repos', 3500);

  return (
    <main>
      <h1>página Home</h1>
      <span>Seja bem-vindo(a) a página Home!</span>

      <h3>Meus repositórios</h3>

      {
        data.map((item) => {
          return (
            <div key={item.id}>
              <strong>Repositório: </strong> <a>{item.name}</a>
              <br />
              <OwnerRepo 
                avatar_url={item.owner.avatar_url}
                name={item.owner.login}
              />
              <br />
            </div>
          );
        })
      }
    </main>
  );
}