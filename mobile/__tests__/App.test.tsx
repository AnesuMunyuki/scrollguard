/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

test('renders the dashboard inside the tab navigator', async () => {
  let renderer!: ReactTestRenderer.ReactTestRenderer;

  await ReactTestRenderer.act(async () => {
    renderer = ReactTestRenderer.create(<App />);
  });

  // Let React Navigation's internal timers run while still inside act().
  await ReactTestRenderer.act(async () => {
    jest.runOnlyPendingTimers();
  });

  expect(JSON.stringify(renderer.toJSON())).toContain('Screen time today');

  // Unmount so nothing fires after the test environment is torn down.
  await ReactTestRenderer.act(async () => {
    renderer.unmount();
  });
});