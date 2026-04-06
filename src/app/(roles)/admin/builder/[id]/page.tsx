"use client";

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import FormBuilderClient from '@/src/components/admin/forms/FormBuilderClient';

export default function BuilderPage() {
  const params = useParams();
  const id = params.id as string;

  // Simulate fetching form
  const mockForm = {
    id,
    name: id === 'new' ? 'New Form' : 'Discovery Stage Registration',
    description: 'Foundation school registration for new members and converts.',
    status: 'DRAFT',
    content: '[]' // JSON string of elements
  };

  return <FormBuilderClient form={mockForm} />;
}
