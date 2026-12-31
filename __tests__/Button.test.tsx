import { fireEvent, render, screen } from '@testing-library/react-native';

import { Button } from '../src/components/Button';

test('calls onPress once on a tap', async () => {
  const onPress = jest.fn();
  await render(<Button label="Save" onPress={onPress} />);

  await fireEvent.press(screen.getByRole('button', { name: 'Save' }));

  expect(onPress).toHaveBeenCalledTimes(1);
});
