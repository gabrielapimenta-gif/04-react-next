"use client";
import Link from 'next/link';
import { useContador } from '../context/ContadorContext';
export default function decrementar() {
    const { valor, decrementar } = useContador();
    return (
        <main className="p-4">
            <p>Valor: {valor}</p>

            <button onClick={decrementar} className="w-full py-3 my-3 rounded-lg text-white bg-blue-700">Decrementar</button>

            <br />
            <Link href="/">

                <button className="w-full py-3 my-3 rounded-lg text-white bg-blue-700">Voltar</button>

            </Link>
        </main>
    );
}