import { INFORMAL_NOTIFICATION_TIMELINE_MOCK } from '../../../__mocks__/InformalNotificationTimeline.mock';
import { render } from '../../../__test__/test-utils';
import { InformalNotificationStatusV1 } from '../../../generated-client/informal-notifications';
import InformalNotificationSenderTimeline from '../InformalNotificationSenderTimeline';

const { notificationStatusHistory, communicationOutcomes } = INFORMAL_NOTIFICATION_TIMELINE_MOCK;

describe('InformalNotificationSenderTimeline Component', () => {
  it('renders every status of the history with its copy', () => {
    const { getByText, queryByText } = render(
      <InformalNotificationSenderTimeline
        statusHistory={notificationStatusHistory}
        communicationOutcomes={communicationOutcomes}
      />
    );

    expect(getByText('informal.status.completed.label')).toBeInTheDocument();
    expect(getByText('informal.status.completed.description')).toBeInTheDocument();
    expect(getByText('informal.status.processing.label')).toBeInTheDocument();
    expect(getByText('informal.status.accepted.label')).toBeInTheDocument();
    expect(getByText('informal.status.accepted.description')).toBeInTheDocument();
    // processing shows the channel groups instead of its description
    expect(queryByText('informal.status.processing.description')).not.toBeInTheDocument();
  });

  it('shows the channel groups under the processing status, SEND included', () => {
    const { getByText } = render(
      <InformalNotificationSenderTimeline
        statusHistory={notificationStatusHistory}
        communicationOutcomes={communicationOutcomes}
      />
    );

    expect(getByText('informal.detail.send-by-channel.channel.pec')).toBeInTheDocument();
    expect(getByText('informal.detail.send-by-channel.channel.send')).toBeInTheDocument();
    expect(getByText('informal.timeline.event.filed.send')).toBeInTheDocument();
  });

  it('shows the SEND group in the status next to the accepted one when the BFF does not return the processing status', () => {
    const { getByText, queryByText } = render(
      <InformalNotificationSenderTimeline
        statusHistory={notificationStatusHistory.filter(
          (item) => item.status !== InformalNotificationStatusV1.Processing
        )}
        communicationOutcomes={communicationOutcomes}
      />
    );

    expect(queryByText('informal.status.processing.label')).not.toBeInTheDocument();
    expect(getByText('informal.status.completed.label')).toBeInTheDocument();
    expect(getByText('informal.detail.send-by-channel.channel.send')).toBeInTheDocument();
    expect(getByText('informal.timeline.event.filed.send')).toBeInTheDocument();
  });

  it('shows the delivered outcome when the communication is delivered but not viewed', () => {
    const { getByText, queryByText } = render(
      <InformalNotificationSenderTimeline
        statusHistory={notificationStatusHistory}
        communicationOutcomes={{ delivered: true, viewed: false }}
      />
    );

    expect(getByText('informal.timeline.outcome.delivered.title')).toBeInTheDocument();
    expect(queryByText('informal.timeline.outcome.viewed.title')).not.toBeInTheDocument();
    expect(queryByText('informal.timeline.outcome.paid.title')).not.toBeInTheDocument();
  });

  it('shows only the viewed outcome when the communication is viewed', () => {
    const { getByText, queryByText } = render(
      <InformalNotificationSenderTimeline
        statusHistory={notificationStatusHistory}
        communicationOutcomes={{ delivered: true, viewed: true }}
      />
    );

    expect(getByText('informal.timeline.outcome.viewed.title')).toBeInTheDocument();
    expect(queryByText('informal.timeline.outcome.delivered.title')).not.toBeInTheDocument();
    expect(queryByText('informal.timeline.outcome.paid.title')).not.toBeInTheDocument();
  });

  it.each([
    { delivered: true, viewed: true },
    { delivered: true, viewed: false },
    { delivered: false, viewed: false },
  ])(
    'shows only the paid outcome when paid is true, delivered is $delivered and viewed is $viewed',
    ({ delivered, viewed }) => {
      const { getByText, queryByText } = render(
        <InformalNotificationSenderTimeline
          statusHistory={notificationStatusHistory}
          communicationOutcomes={{ delivered, viewed, paid: true }}
        />
      );

      expect(getByText('informal.timeline.outcome.paid.title')).toBeInTheDocument();
      expect(getByText('informal.timeline.outcome.paid.description')).toBeInTheDocument();
      expect(queryByText('informal.timeline.outcome.viewed.title')).not.toBeInTheDocument();
      expect(queryByText('informal.timeline.outcome.delivered.title')).not.toBeInTheDocument();
    }
  );

  it('does not show any outcome when all outcomes are false', () => {
    const { queryByText } = render(
      <InformalNotificationSenderTimeline
        statusHistory={notificationStatusHistory}
        communicationOutcomes={{ delivered: false, viewed: false, paid: false }}
      />
    );

    expect(queryByText('informal.timeline.outcome.paid.title')).not.toBeInTheDocument();
    expect(queryByText('informal.timeline.outcome.viewed.title')).not.toBeInTheDocument();
    expect(queryByText('informal.timeline.outcome.delivered.title')).not.toBeInTheDocument();
  });
});
