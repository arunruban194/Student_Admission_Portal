import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import App from './App';
import store from './Redux/Store';

test('shows the home page', () => {
  render(<Provider store={store}><App /></Provider>);
  expect(screen.getByText('Student Admission Portal')).toBeInTheDocument();
});
