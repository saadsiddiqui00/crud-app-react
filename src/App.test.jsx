import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';

beforeEach(() => {
  localStorage.clear();
});

async function addItem(user, name) {
  await user.type(screen.getByLabelText('New item'), name);
  await user.click(screen.getByRole('button', { name: 'Add' }));
}

test('shows an empty state at the start', () => {
  render(<App />);
  expect(screen.getByText('No items yet.')).toBeInTheDocument();
});

test('adds a new item', async () => {
  const user = userEvent.setup();
  render(<App />);
  await addItem(user, 'Milk');
  expect(screen.getByText('Milk')).toBeInTheDocument();
  expect(screen.getByText('1 item(s)')).toBeInTheDocument();
});

test('shows an error for an empty name', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('button', { name: 'Add' }));
  expect(screen.getByRole('alert')).toHaveTextContent('Please enter a name.');
});

test('does not add the same item twice', async () => {
  const user = userEvent.setup();
  render(<App />);
  await addItem(user, 'Milk');
  await addItem(user, 'milk');
  expect(screen.getByRole('alert')).toHaveTextContent('This item already exists.');
  expect(screen.getByText('1 item(s)')).toBeInTheDocument();
});

test('edits an item', async () => {
  const user = userEvent.setup();
  render(<App />);
  await addItem(user, 'Milk');
  await user.click(screen.getByRole('button', { name: 'Edit item Milk' }));
  const input = screen.getByLabelText('Edit Milk');
  await user.clear(input);
  await user.type(input, 'Bread');
  await user.click(screen.getByRole('button', { name: 'Save' }));
  expect(screen.getByText('Bread')).toBeInTheDocument();
  expect(screen.queryByText('Milk')).not.toBeInTheDocument();
});

test('deletes an item', async () => {
  const user = userEvent.setup();
  render(<App />);
  await addItem(user, 'Milk');
  await user.click(screen.getByRole('button', { name: 'Delete item Milk' }));
  expect(screen.getByText('No items yet.')).toBeInTheDocument();
});

test('filters items with the search box', async () => {
  const user = userEvent.setup();
  render(<App />);
  await addItem(user, 'Milk');
  await addItem(user, 'Bread');
  await user.type(screen.getByLabelText('Search items'), 'br');
  expect(screen.getByText('Bread')).toBeInTheDocument();
  expect(screen.queryByText('Milk')).not.toBeInTheDocument();
});

test('keeps items after a reload', async () => {
  const user = userEvent.setup();
  const { unmount } = render(<App />);
  await addItem(user, 'Milk');
  unmount();
  render(<App />);
  expect(screen.getByText('Milk')).toBeInTheDocument();
});
