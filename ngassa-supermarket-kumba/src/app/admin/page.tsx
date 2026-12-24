import React from 'react';
import type { Metadata } from 'next';
import { AdminPortalClient } from '@/components/AdminPortalClient';

export const metadata: Metadata = {
  title: 'Store & Dispatch Portal — Ngassa Supermarket Kumba',
  description:
    'PIN-protected staff portal for Ngassa Supermarket (Sonac Street, Kumba) order fulfillment, delivery dispatch, and event catering inquiries.',
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
