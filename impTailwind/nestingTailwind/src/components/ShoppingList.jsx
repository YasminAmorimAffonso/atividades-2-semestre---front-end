
import { React, useState } from "react";

import Button from "./ui/Button";


export default function ShoppingList({items, onToggle, onRemove}){

    return (

        <div className="space-y-3">

            {items.lenght == 0 ? (

                <p className="text-gray-500">Nenhum Item encontrado, por favor, adicione algo</p>

            ) : (

                items.map(item => (

                    <div className={`card-title ${item.bought ? "line-through text-gray-400" : ""}`}>

                        {item.text}

                    </div>

                ))

            )
        
        };

        </div>

    );

}