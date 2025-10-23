import { React, useState } from "react";

import Button from "./ui/Button";



export default function ShoppingForm({onAdd}){

    const [text, setText] = useState("");

    const handleSubmit = (e) => {

        e.preventDefault(); //evita refresh

        if (!text.trim()) return; //evita adicionar texto vazio

        onAdd(text.trim()); //passa o valor para o "Pai"

        setText(""); //limpa o campo

    };

    return (

        <form onSubmit={handleSubmit} className="flex gap-2 items-center">

            <input type="text" placeholder="Adicionar Item (Ex.: Café)" value={text} onChange={(e) => setText(e.target.value)} className="border rounded-md px-3 py-2 flex-1"/>

            <button type="submit">Adicionar</button>

        </form>

    );

}