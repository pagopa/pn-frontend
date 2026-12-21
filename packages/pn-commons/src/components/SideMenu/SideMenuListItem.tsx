import { MouseEvent } from 'react';
import { useHref } from 'react-router-dom';

import { Circle, ExitToApp } from '@mui/icons-material';
import { ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import Badge from '@mui/material/Badge';

import { SideMenuItem } from '../../models/SideMenuItem';
import { getLocalizedOrDefaultLabel } from '../../utility/localization.utility';
import NotificationBadge from './NotificationBadge';

type Props = {
  item: SideMenuItem;
  selected?: boolean;
  style?: { [key: string]: string | number };
  goOutside?: boolean;
  onSelect?: () => void;
  handleLinkClick: (item: SideMenuItem) => void;
};

function renderIcon(Icon: any): JSX.Element | null {
  if (typeof Icon === 'object') {
    return <Icon />;
  } else if (typeof Icon === 'function') {
    return Icon();
  } else {
    return null;
  }
}

/** ctrl/cmd/shift/alt click or not left click: the browser opens the link in a new tab or window */
const opensInNewTab = (event: MouseEvent<HTMLElement>) =>
  event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0;

const getLinkProps = (
  isLink: boolean,
  goOutside: boolean,
  route: string,
  internalHref: string,
  selected?: boolean
) => {
  if (!isLink) {
    return {};
  }
  if (goOutside) {
    return { component: 'a' as const, href: route, target: '_blank', rel: 'noopener noreferrer' };
  }
  return {
    component: 'a' as const,
    href: internalHref,
    'aria-current': selected ? ('page' as const) : undefined,
  };
};

/**
 * SideMenu List Item: rappresenta un item nel menu di navigazione laterale. Se goOutside è true al click viene aperta un'altra tab del browser.
 * @param item SideMenuItem
 * @param selected boolean, optional
 * @param style optional
 * @param goOutside boolean, default false
 * @param onSelect onSelect action
 * @param handleLinkClick navigation action
 */
const SideMenuListItem = ({
  item,
  selected,
  style,
  goOutside = false,
  handleLinkClick,
  onSelect,
}: Props) => {
  // an item that opens a page is a link: screen readers announce it as a link and
  // it can be opened in a new tab. Items without a page (e.g. actions) stay buttons
  const isLink = !!item.route && (goOutside || !item.notSelectable);
  const internalHref = useHref(goOutside || !item.route ? '.' : item.route);
  const linkProps = getLinkProps(isLink, goOutside, item.route, internalHref, selected);

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    if (isLink && !goOutside && opensInNewTab(event)) {
      return;
    }
    if (onSelect) {
      onSelect();
    }
    if (goOutside) {
      // the link itself opens the page in a new tab
      item.action?.();
      return;
    }
    if (isLink) {
      // navigation inside the app, without reloading the page
      event.preventDefault();
    }
    handleLinkClick(item);
  };

  const handleAuxClick = (event: MouseEvent<HTMLElement>) => {
    // the middle click opens the external link in a new tab without firing the click event
    if (isLink && goOutside && event.button === 1) {
      item.action?.();
    }
  };

  return (
    <ListItemButton
      id={`side-item-${item.label}`}
      selected={selected}
      onClick={handleClick}
      onAuxClick={handleAuxClick}
      {...linkProps}
      sx={style}
      data-testid={`sideMenuItem-${item.label}`}
    >
      {item.icon && (
        <ListItemIcon>
          {item.dotBadge ? (
            <Badge color="primary" variant="dot" id={`sideMenuItem-${item.label}-badge`}>
              <item.icon />
            </Badge>
          ) : (
            renderIcon(item.icon)
          )}
        </ListItemIcon>
      )}
      <ListItemText
        id={`menu-item(${item.label.toLowerCase()})`}
        primary={item.label}
        data-testid={`menu-item(${item.label.toLowerCase()})`}
      />
      {item.dotNotification && (
        <Circle
          data-testid="new-notification-badge"
          role="img"
          aria-hidden={false}
          aria-label={getLocalizedOrDefaultLabel('common', 'menu.new-notifications')}
          sx={{
            width: 8,
            height: 8,
            color: 'primary.main',
            flexShrink: 0,
            mr: 1,
          }}
        />
      )}
      {item.rightBadgeNotification && (
        <NotificationBadge numberOfNotification={item.rightBadgeNotification} />
      )}
      {goOutside && <ExitToApp color="action" />}
    </ListItemButton>
  );
};

export default SideMenuListItem;
