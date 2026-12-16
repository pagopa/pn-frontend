import { NotificationStatus } from '@pagopa-pn/pn-commons';

import {
  parsedEmptyResponseMock,
  parsedResponseMock,
  rawResponseMock,
} from '../../../__mocks__/Statistics.mock';
import { IFiledStatistics, StatisticsDataTypes } from '../../../models/Statistics';
import { FiledStatisticsData } from '../FiledStatisticsData';
import StatisticsDataFactory from '../StatisticsDataFactory';

describe('FiledStatisticsData', () => {
  const statisticsDataFactory = new StatisticsDataFactory();
  const instance = statisticsDataFactory.create(
    StatisticsDataTypes.FiledStatistics
  ) as FiledStatisticsData;

  it('returns the class name', () => {
    const className = instance.getName();
    expect(className).toStrictEqual(StatisticsDataTypes.FiledStatistics);
  });

  it('parses full response data and resets properly', () => {
    const initialData = instance.getData(); // get initial empty data
    const initialDataMock = parsedEmptyResponseMock.data[StatisticsDataTypes.FiledStatistics];

    // checks initial data is empty
    expect(initialData).toStrictEqual(initialDataMock);

    // checks the parse method populates data as expected
    instance.parse(rawResponseMock);
    const parsedData = instance.getData();
    expect(parsedData).toStrictEqual(parsedResponseMock.data[StatisticsDataTypes.FiledStatistics]);

    // resets data
    instance.resetData();
    expect(instance.getData()).toStrictEqual(initialDataMock);
  });

  it('counts multi-recipient notifications as accepted or refused based on notification_status', () => {
    const baseRow = rawResponseMock.notificationsOverview[0];
    instance.parse({
      ...rawResponseMock,
      notificationsOverview: [
        { ...baseRow, notification_request_status: '-', notifications_count: 5 },
        {
          ...baseRow,
          notification_request_status: '-',
          notification_status: NotificationStatus.REFUSED,
          notifications_count: 2,
        },
      ],
    });
    const data = instance.getData() as IFiledStatistics;
    expect(data[NotificationStatus.ACCEPTED].count).toBe(5);
    expect(data[NotificationStatus.REFUSED].count).toBe(2);
    expect(data.multirecipientCount).toBe(7);
    instance.resetData();
  });
});
