import { render, screen } from '@testing-library/react';
import RecipeCard from '../components/RecipeCard';

test('renders recipe card with title', () => {
  const recipe = { _id: '1', name: 'Test Recipe', cuisine: 'Test', prepTimeMinutes: 10, tags: ['a'] };
  render(<RecipeCard recipe={recipe} />);
  expect(screen.getByText(/Test Recipe/i)).toBeInTheDocument();
});