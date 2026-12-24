import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import App from './App.jsx';

afterEach(cleanup);

test('starts the quiz as Anonymous when no name is entered', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Quiz App' })).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Start Quiz' }));
  expect(screen.getByText(/Anonymous, your current score is 0/)).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'When did MIT first admit students?' })).toBeTruthy();
});

test('uses the entered name and scores a correct answer', () => {
  render(<App />);
  fireEvent.change(screen.getByPlaceholderText('Enter Your Name Here'), { target: { value: 'Ada' } });
  fireEvent.click(screen.getByRole('button', { name: 'Start Quiz' }));
  fireEvent.click(screen.getByRole('button', { name: '1865' }));
  fireEvent.click(screen.getByRole('button', { name: 'Next Question' }));
  expect(screen.getByText(/Ada, your current score is 1/)).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'Who was the first president of MIT?' })).toBeTruthy();
});
