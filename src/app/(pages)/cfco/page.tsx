'use client';

import { useAppDispatch, useAppSelector } from '@/app/hooks/reduxHooks';
import {
  setCFList,
  setUploadedCfList,
  setVersion,
  toggleComparisonPopup,
  updateWithUploadedData,
} from '@/features/cfco/cfcoSlice';
import { useRouter } from 'next/navigation';

import React from 'react';

const dummyCFList = [
  {
    id: 'cf1',
    name: 'Category A',
    cos: [
      { id: 'co1', name: 'Option A1' },
      { id: 'co2', name: 'Option A2' },
    ],
  },
  {
    id: 'cf2',
    name: 'Category B',
    cos: [
      { id: 'co3', name: 'Option B1' },
    ],
  },
];

const dummyUploadedList = [
  {
    id: 'cf1',
    name: 'Category A (Updated)',
    cos: [
      { id: 'co1', name: 'Option A1' },
      { id: 'co4', name: 'Option A3' },
    ],
  },
];

export default function cfco() {
  const dispatch = useAppDispatch();
  const { cfList, uploadedCfList, version, showComparison } = useAppSelector(
    (state) => state.cfco
  );

  const router = useRouter();

  return (
    <div>
      <h1>CF-CO Test Page</h1>

      <button onClick={() => dispatch(setCFList(dummyCFList))}>
        Load CF List
      </button>

      <button
        onClick={() => {
          dispatch(setUploadedCfList(dummyUploadedList));
          dispatch(setVersion('v2.0'));
          dispatch(toggleComparisonPopup(true));
        }}
      >
        Upload New File
      </button>

      <button onClick={() => dispatch(updateWithUploadedData())}>
        Accept Uploaded Data
      </button>

      <h2>Current CF List</h2>
      <pre>{JSON.stringify(cfList, null, 2)}</pre>

      <button onClick={() => router.push("/cfco/modal")}>
        Upload File
      </button>

      <h2>Version: {version}</h2>
      <h2>Show Comparison Popup: {showComparison.toString()}</h2>
    </div>
  );
}
