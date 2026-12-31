import { fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import * as settings from '../src/data/settings';

jest.mock('../modules/no-backup/src/NoBackupModule', () => ({
  __esModule: true,
  default: { excludeFolderAsync: jest.fn(async () => true) },
}));

afterEach(() => jest.restoreAllMocks());

const tap = () => fireEvent.press(screen.getByRole('button', { name: 'What to expect?' }));

test('shows the picture, the title, the text and the button', async () => {
  await renderRouter('./app', { initialUrl: '/' });

  expect(screen.getByRole('header', { name: 'Design a meaningful life' })).toBeOnTheScreen();
  expect(screen.getByText(/Welcome to this deeply transforming journey/)).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'What to expect?' })).toBeOnTheScreen();
  expect(screen.getByTestId('welcome-picture')).toBeOnTheScreen();
});

test('changes the test line from "no" to "yes" after a tap', async () => {
  await renderRouter('./app', { initialUrl: '/' });
  expect(await screen.findByText('Saved on this phone: no')).toBeOnTheScreen();

  await tap();

  expect(await screen.findByText('Saved on this phone: yes')).toBeOnTheScreen();
});

test('shows "error" when saving fails', async () => {
  jest.spyOn(settings, 'getWelcomeSeen').mockResolvedValue(false);
  jest.spyOn(settings, 'saveWelcomeSeen').mockRejectedValue(new Error('disk full'));
  await renderRouter('./app', { initialUrl: '/' });

  await tap();

  expect(await screen.findByText('Saved on this phone: error')).toBeOnTheScreen();
});

test('shows "error" when reading fails', async () => {
  jest.spyOn(settings, 'getWelcomeSeen').mockRejectedValue(new Error('broken'));
  await renderRouter('./app', { initialUrl: '/' });

  expect(await screen.findByText('Saved on this phone: error')).toBeOnTheScreen();
});
