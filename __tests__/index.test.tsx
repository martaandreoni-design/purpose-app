import { screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

test('shows the picture, the title, the text and the button', async () => {
  await renderRouter('./app', { initialUrl: '/' });

  expect(screen.getByRole('header', { name: 'Design a meaningful life' })).toBeOnTheScreen();
  expect(screen.getByText(/Welcome to this deeply transforming journey/)).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'What to expect?' })).toBeOnTheScreen();
  expect(screen.getByTestId('welcome-picture')).toBeOnTheScreen();
});
