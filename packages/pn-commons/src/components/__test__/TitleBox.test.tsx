import { render } from '../../test-utils';
import TitleBox from '../TitleBox';

describe('test TitleBox component', () => {
  it('renders the full component', () => {
    const { container, getByRole } = render(
      <TitleBox title={'Test title'} subTitle={'Test subtitle'} />
    );
    expect(getByRole('heading', { level: 1, name: /test title/i })).toBeInTheDocument();
    expect(container).toHaveTextContent(/test subtitle/i);
  });
});
