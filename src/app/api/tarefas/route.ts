import { NextResponse } from "next/server";

let tarefas = [
  { id: 1, title: "Tarefa 1", completed: false },
  { id: 2, title: "Tarefa 2", completed: true },
];

export async function GET(request: Request) {
  return NextResponse.json(tarefas);
}

export async function POST(request: Request) {
  const { title } = await request.json();

  const newTarefa = {
    id: tarefas.length + 1,
    title,
    completed: false,
  };

  tarefas.push(newTarefa);

  return NextResponse.json(newTarefa, { status: 201 });
}

export async function PUT(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = parseInt(searchParams.get("id") || "0");
  
  const { title, completed } = await request.json();
  const index = tarefas.findIndex(t => t.id === id);

  if (index !== -1) {
    tarefas[index].title = title;
    tarefas[index].completed = completed;
    return NextResponse.json(tarefas[index]);
  }

  return NextResponse.json({ message: "Tarefa não encontrada" }, { status: 404 });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = parseInt(searchParams.get("id") || "0");
  const index = tarefas.findIndex(t => t.id === id);

  if (index !== -1) {
    const deletedTarefa = tarefas.splice(index, 1);
    return NextResponse.json(deletedTarefa[0]);
  }
  
  return NextResponse.json({ message: "Tarefa não encontrada" }, { status: 404 });
}