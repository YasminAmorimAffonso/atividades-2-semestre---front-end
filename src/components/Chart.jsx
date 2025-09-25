

import React from "react";

import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, } from "recharts"; 

// Dados de exemplo (poderiamos puxar esses dados de uma API)

const data = [

    {mes: "Jan", vendas: 4000, usuarios: 2400},
    {mes: "Fev", vendas: 3000, usuarios: 1800},
    {mes: "Mar", vendas: 2700, usuarios: 3870},
    {mes: "Abr", vendas: 4800, usuarios: 1400},
    {mes: "Mai", vendas: 5000, usuarios: 2000},
    {mes: "Jun", vendas: 1800, usuarios: 3000},
    {mes: "Jul", vendas: 3500, usuarios: 6000}
];

const Chart = () => {

    return(

        <div className="h-64 sm:h-80 w-full">

            {/* O ResponseContainer faz o gráfico se adaptar ao tamanho da tela em pixels */}

            <ResponsiveContainer width="100%" height="100%">

                <LineChart data={data}>

                    {/* Linhas do gráfico */}

                    <Line type={"monotone"} dataKey= "vendas" stroke="#2563eb" strokeWidth={3}/>

                    <Line type={"monotone"} dataKey= "usuarios" stroke="#16a34a" strokeWidth={3}/>

                    {/* Grade de fundo do gráfico */}

                    <CartesianGrid stroke="#ccc" strokeDasharray="5 5"/>

                    {/* Eixos */}

                    <XAxis dataKey="mes"/>

                    <YAxis />

                    {/* Tooltip interativo */}

                    <Tooltip />

                </LineChart>

            </ResponsiveContainer>

        </div>

    );

};


export default Chart;