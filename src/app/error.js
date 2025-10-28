'use client';

import { useEffect } from 'react';
import ServerError from '@/components/templates/errorPages/ServerError/ServerError';

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error('Error:', error);
  }, [error]);

  return <ServerError />;
}