'use client';

import { useState } from 'react';
import SurrenderHero from '@/components/surrender/SurrenderHero';
import SurrenderInfo from '@/components/surrender/SurrenderInfo';
import SurrenderCTA from '@/components/surrender/SurrenderCTA';
import SurrenderForm from '@/components/surrender/SurrenderForm';
import Footer from '@/components/Footer';

export default function SurrenderPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <main className="min-h-screen bg-white">
            <SurrenderHero onOpenModal={() => setIsModalOpen(true)} />
            <SurrenderInfo />
            <SurrenderCTA onOpenModal={() => setIsModalOpen(true)} />

            {isModalOpen && (
                <SurrenderForm onClose={() => setIsModalOpen(false)} />
            )}

            <Footer />
        </main>
    );
}
