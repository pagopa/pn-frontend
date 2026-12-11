import { DialogTitle } from '@mui/material';

import { createMatchMedia, render, waitFor } from '../../../test-utils';
import PnDialog from '../PnDialog';
import PnDialogContent from '../PnDialogContent';

describe('PnDialog Component', () => {
  it('renders component - desktop', () => {
    window.matchMedia = createMatchMedia(2000);
    const { queryByTestId } = render(
      <PnDialog open>
        <DialogTitle data-testid="dialog-title">Title</DialogTitle>
        <PnDialogContent>
          <div data-testid="dialog-other-content">Other content</div>
        </PnDialogContent>
      </PnDialog>
    );

    const content = queryByTestId('dialog');
    expect(content).toBeInTheDocument();
    const subtitle = queryByTestId('dialog-title');
    expect(subtitle).toBeInTheDocument();
    expect(subtitle).toHaveStyle('padding: 32px 32px 16px 32px;');
    const otherContent = queryByTestId('dialog-other-content');
    expect(otherContent).toBeInTheDocument();
  });

  it('renders component - mobile', () => {
    window.matchMedia = createMatchMedia(500);
    const { queryByTestId } = render(
      <PnDialog open>
        <DialogTitle data-testid="dialog-title">Title</DialogTitle>
        <PnDialogContent>
          <div data-testid="dialog-other-content">Other content</div>
        </PnDialogContent>
      </PnDialog>
    );

    const content = queryByTestId('dialog');
    expect(content).toBeInTheDocument();
    const subtitle = queryByTestId('dialog-title');
    expect(subtitle).toBeInTheDocument();
    expect(subtitle).toHaveStyle('padding: 24px 24px 16px 24px');
    const otherContent = queryByTestId('dialog-other-content');
    expect(otherContent).toBeInTheDocument();
  });

  it('moves the focus to the dialog when it opens', async () => {
    const { getByRole } = render(
      <PnDialog open aria-labelledby="dialog-title">
        <DialogTitle id="dialog-title">Title</DialogTitle>
        <PnDialogContent>
          <div>Other content</div>
        </PnDialogContent>
      </PnDialog>
    );

    const dialog = getByRole('dialog');
    await waitFor(() => {
      expect(dialog).toHaveFocus();
    });
    expect(dialog).toHaveAccessibleName('Title');
  });

  it('does not steal the focus from an element inside the dialog', async () => {
    const { getByRole, getByTestId } = render(
      <PnDialog open>
        <DialogTitle>Title</DialogTitle>
        <PnDialogContent>
          <button autoFocus data-testid="autofocus-button">
            Button
          </button>
        </PnDialogContent>
      </PnDialog>
    );

    await waitFor(() => {
      expect(getByTestId('autofocus-button')).toHaveFocus();
    });
    expect(getByRole('dialog')).not.toHaveFocus();
  });

  it('does not move the focus when disableAutoFocus is set', async () => {
    const { getByRole } = render(
      <PnDialog open disableAutoFocus>
        <DialogTitle>Title</DialogTitle>
        <PnDialogContent>
          <div>Other content</div>
        </PnDialogContent>
      </PnDialog>
    );

    const dialog = getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(dialog).not.toHaveFocus();
  });
});
