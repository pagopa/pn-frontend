import { vi } from 'vitest';

import { fireEvent, render } from '../../test-utils';
import CourtesyPage from '../CourtesyPage';

const mockClickFn = vi.fn();

describe('test CourtesyPage component', () => {
  it('renders the full component', () => {
    const { container } = render(
      <CourtesyPage
        title="Test title"
        subtitle="Test subtitle"
        onClick={mockClickFn}
        onClickLabel="Click label"
      />
    );

    expect(container).toHaveTextContent(/test title/i);
    expect(container).toHaveTextContent(/test subtitle/i);
  });

  it('renders the title as the main heading of the page and announces it', () => {
    const { getByRole } = render(<CourtesyPage title="Delega creata" />);
    expect(getByRole('heading', { level: 1, name: 'Delega creata' })).toBeInTheDocument();
    // the page is replaced without a navigation: the focus moves to the start point of the page
    const anchor = document.getElementById('page-title-anchor');
    expect(anchor).toHaveFocus();
    expect(anchor).toHaveTextContent('Delega creata');
  });

  it('clicks on the action button', () => {
    const { getByText } = render(
      <CourtesyPage
        title="Test title"
        subtitle="Test subtitle"
        onClick={mockClickFn}
        onClickLabel="Click label"
      />
    );
    const button = getByText('Click label');
    fireEvent.click(button);
    expect(mockClickFn).toHaveBeenCalledTimes(1);
  });
});
