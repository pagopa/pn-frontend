import { render } from '../../../test-utils';
import { LoadingOverlay } from '../LoadingOverlay';

describe('LoadingOverlay Component', () => {
  const setLoadingState = (result: boolean) => ({
    preloadedState: {
      appState: {
        loading: {
          result,
        },
      },
    },
  });

  it('renders loading overlay (false)', () => {
    // render component
    const result = render(<LoadingOverlay />, setLoadingState(false));
    const spinner = result.queryByRole('progressbar');
    expect(spinner).not.toBeInTheDocument();
  });

  it('renders loading overlay (true)', () => {
    // render component
    const result = render(<LoadingOverlay />, setLoadingState(true));
    // only one loading indicator for screen readers, with a name
    const spinners = result.getAllByRole('progressbar');
    expect(spinners).toHaveLength(1);
    expect(spinners[0]).toHaveAccessibleName('Caricamento in corso');
  });

  it('gives the focus to the loading indicator, not to an element without a name', () => {
    const result = render(<LoadingOverlay />, setLoadingState(true));
    expect(result.getByRole('progressbar')).toHaveFocus();
  });
});
