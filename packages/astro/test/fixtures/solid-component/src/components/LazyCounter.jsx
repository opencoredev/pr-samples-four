// Based on reproduction from https://code.example.com/ref

import { lazy } from 'solid-js';

export const LazyCounter = lazy(() => import('./Counter'));
