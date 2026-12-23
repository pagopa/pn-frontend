import { vi } from 'vitest';

import { sideMenuItems } from '../../../__mocks__/SideMenu.mock';
import { fireEvent, getById, queryById, render, waitFor, within } from '../../../test-utils';
import SideMenuListItem from '../SideMenuListItem';

const handleLinkClick = vi.fn();
const handleOnSelect = vi.fn();
const mockOpenFn = vi.fn();

describe('SideMenuListItem', () => {
  beforeAll(() => {
    vi.stubGlobal('open', mockOpenFn);
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  afterAll((): void => {
    vi.unstubAllGlobals();
  });

  it('renders component', () => {
    const { getByRole } = render(
      <SideMenuListItem
        item={sideMenuItems[0]}
        handleLinkClick={handleLinkClick}
        onSelect={handleOnSelect}
      />
    );
    const link = getByRole('link');
    const svg = link.querySelector('svg');
    expect(svg).toBeInTheDocument();
    const span = link.querySelector('span');
    expect(span).toBeInTheDocument();
    expect(span).toHaveTextContent(sideMenuItems[0].label);
    const badge = queryById(link, `sideMenuItem-${sideMenuItems[0].label}-badge`);
    expect(badge).not.toBeInTheDocument();
  });

  it('renders a link to the page, marked as current page when selected', () => {
    const { getByRole, rerender } = render(
      <SideMenuListItem item={sideMenuItems[0]} handleLinkClick={handleLinkClick} />
    );
    const link = getByRole('link', { name: sideMenuItems[0].label });
    expect(link).toHaveAttribute('href', sideMenuItems[0].route);
    expect(link).not.toHaveAttribute('aria-current');
    rerender(
      <SideMenuListItem item={sideMenuItems[0]} handleLinkClick={handleLinkClick} selected />
    );
    expect(getByRole('link', { name: sideMenuItems[0].label })).toHaveAttribute(
      'aria-current',
      'page'
    );
  });

  it('renders a button if the item has no page', () => {
    const { getByRole, queryByRole } = render(
      <SideMenuListItem
        item={{ ...sideMenuItems[0], route: '' }}
        handleLinkClick={handleLinkClick}
        onSelect={handleOnSelect}
      />
    );
    expect(queryByRole('link')).not.toBeInTheDocument();
    fireEvent.click(getByRole('button'));
    expect(handleLinkClick).toBeCalledTimes(1);
  });

  it('renders a button if the item is not selectable', () => {
    const { getByRole, queryByRole } = render(
      <SideMenuListItem
        item={{ ...sideMenuItems[0], notSelectable: true }}
        handleLinkClick={handleLinkClick}
        onSelect={handleOnSelect}
      />
    );
    expect(queryByRole('link')).not.toBeInTheDocument();
    expect(getByRole('button')).not.toHaveAttribute('href');
  });

  it('lets the browser open the link in a new tab with ctrl/cmd click', () => {
    const { getByRole } = render(
      <SideMenuListItem
        item={sideMenuItems[0]}
        handleLinkClick={handleLinkClick}
        onSelect={handleOnSelect}
      />
    );
    fireEvent.click(getByRole('link'), { ctrlKey: true });
    fireEvent.click(getByRole('link'), { metaKey: true });
    expect(handleLinkClick).toBeCalledTimes(0);
    expect(handleOnSelect).toBeCalledTimes(0);
  });

  it('clicks side menu list item', async () => {
    const { getByRole } = render(
      <SideMenuListItem
        item={sideMenuItems[0]}
        handleLinkClick={handleLinkClick}
        onSelect={handleOnSelect}
      />
    );
    const link = getByRole('link');
    fireEvent.click(link!);
    await waitFor(() => {
      expect(handleLinkClick).toBeCalledTimes(1);
      expect(handleLinkClick).toBeCalledWith(sideMenuItems[0]);
      expect(handleOnSelect).toBeCalledTimes(1);
    });
  });

  it('renders component - outside link', async () => {
    const { getByRole } = render(
      <SideMenuListItem
        item={sideMenuItems[0]}
        handleLinkClick={handleLinkClick}
        onSelect={handleOnSelect}
        goOutside
      />
    );
    const link = getByRole('link');
    // the link itself opens the page in a new tab
    expect(link).toHaveAttribute('href', sideMenuItems[0].route);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    fireEvent.click(link!);
    await waitFor(() => {
      expect(handleLinkClick).toBeCalledTimes(0);
      expect(handleOnSelect).toBeCalledTimes(1);
      expect(mockOpenFn).toBeCalledTimes(0);
    });
  });

  it('calls the action of the outside link on middle click', () => {
    const action = vi.fn();
    const { getByRole } = render(
      <SideMenuListItem
        item={{ ...sideMenuItems[0], action }}
        handleLinkClick={handleLinkClick}
        onSelect={handleOnSelect}
        goOutside
      />
    );
    const link = getByRole('link');
    fireEvent(link, new MouseEvent('auxclick', { bubbles: true, button: 1 }));
    expect(action).toBeCalledTimes(1);
    // the right click only opens the context menu
    fireEvent(link, new MouseEvent('auxclick', { bubbles: true, button: 2 }));
    expect(action).toBeCalledTimes(1);
    expect(handleLinkClick).toBeCalledTimes(0);
  });

  it('does nothing on middle click of an internal link', () => {
    const action = vi.fn();
    const { getByRole } = render(
      <SideMenuListItem
        item={{ ...sideMenuItems[0], action }}
        handleLinkClick={handleLinkClick}
        onSelect={handleOnSelect}
      />
    );
    fireEvent(getByRole('link'), new MouseEvent('auxclick', { bubbles: true, button: 1 }));
    expect(action).toBeCalledTimes(0);
    expect(handleLinkClick).toBeCalledTimes(0);
  });

  it('does not open a blank tab for an outside item without page', () => {
    const action = vi.fn();
    const { getByRole } = render(
      <SideMenuListItem
        item={{ ...sideMenuItems[0], route: '', action }}
        handleLinkClick={handleLinkClick}
        onSelect={handleOnSelect}
        goOutside
      />
    );
    fireEvent.click(getByRole('button'));
    expect(action).toBeCalledTimes(1);
    expect(mockOpenFn).toBeCalledTimes(0);
  });

  it('renders link with badge', () => {
    const { getByRole } = render(
      <SideMenuListItem
        item={{ ...sideMenuItems[0], dotBadge: true }}
        handleLinkClick={handleLinkClick}
        onSelect={handleOnSelect}
      />
    );
    const link = getByRole('link');
    const badge = getById(link, `sideMenuItem-${sideMenuItems[0].label}-badge`);
    expect(badge).toBeInTheDocument();
  });

  it('renders link with notification badge', () => {
    const { getByRole } = render(
      <SideMenuListItem
        item={{ ...sideMenuItems[0], rightBadgeNotification: 10 }}
        handleLinkClick={handleLinkClick}
        onSelect={handleOnSelect}
      />
    );
    const link = getByRole('link');
    const badge = within(link).getByTestId('notifications');
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveTextContent('10');
  });

  it('renders link with new notification dot', () => {
    const { getByRole } = render(
      <SideMenuListItem
        item={{ ...sideMenuItems[0], dotNotification: true }}
        handleLinkClick={handleLinkClick}
        onSelect={handleOnSelect}
      />
    );
    const link = getByRole('link');
    const dot = within(link).getByTestId('new-notification-badge');
    expect(dot).toBeInTheDocument();
    expect(dot).toHaveAttribute('aria-label', 'menu.new-notifications');
  });

  it('does not render new notification dot when dotNotification is false', () => {
    const { getByRole } = render(
      <SideMenuListItem
        item={{ ...sideMenuItems[0], dotNotification: false }}
        handleLinkClick={handleLinkClick}
        onSelect={handleOnSelect}
      />
    );
    const link = getByRole('link');
    const dot = within(link).queryByTestId('new-notification-badge');
    expect(dot).not.toBeInTheDocument();
  });
});
