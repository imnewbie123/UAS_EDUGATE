import { redirect } from 'next/navigation';

export default function RootPage() {
  // This page will immediately redirect to the dashboard.
  // The actual authentication check happens in the layout.
  // This simplifies the root page and avoids content flashes.
  redirect('/dashboard');
}
