import type { Metadata } from 'next';
import { AdminPortal } from '@/components/AdminPortal';

export const metadata: Metadata = {
  title: 'Portail Agence & Dossiers — Concept Immobilier & Design',
  description:
    'Espace sécurisé de gestion des visites privées, mandats locatifs diaspora, projets design et messages clients.',
};

export default function AdminPage() {
  return <AdminPortal />;
}
