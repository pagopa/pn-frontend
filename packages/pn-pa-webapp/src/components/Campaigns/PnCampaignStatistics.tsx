import { useTranslation } from 'react-i18next';

import { DraftsOutlined, MarkEmailReadOutlined } from '@mui/icons-material';
import { Box } from '@mui/material';
import { MIProgressKpiCard } from '@pagopa/mui-italia';

import { BffCampaignStatisticsResponseV1 } from '../../generated-client/informal-notifications';

type CampaignStatisticsProps = {
  statistics: BffCampaignStatisticsResponseV1;
};

const PnCampaignStatistics = ({ statistics }: CampaignStatisticsProps) => {
  const { t } = useTranslation('campaigns');
  const { stats } = statistics;

  const denominator = stats.totalCount;

  const kpis = [
    {
      key: 'sent',
      icon: <img src="/icons/send.svg" width={24} height={24} alt="" />,
      numerator: stats.sentOnChannelCount,
      title: t('detail.statistics.sent.title'),
      tooltip: t('detail.statistics.sent.tooltip'),
    },
    {
      key: 'delivered',
      icon: <MarkEmailReadOutlined />,
      numerator: stats.deliveredCount,
      title: t('detail.statistics.delivered.title'),
      tooltip: t('detail.statistics.delivered.tooltip'),
    },
    {
      key: 'viewed',
      icon: <DraftsOutlined />,
      numerator: stats.viewed.firstViewedCount,
      title: t('detail.statistics.viewed.title'),
      tooltip: t('detail.statistics.viewed.tooltip'),
    },
  ];

  return (
    <Box
      sx={{
        mt: 2,
        display: 'flex',
        gap: 2,
        overflowX: 'auto',
        scrollSnapType: 'x mandatory',
      }}
    >
      {kpis.map(({ key, icon, numerator, title, tooltip }) => (
        <Box
          key={key}
          sx={{
            display: 'flex',
            flex: '1 0 240px',
            scrollSnapAlign: 'start',
            '& > .MuiPaper-root': {
              flex: 1,
              minWidth: 0,
            },
          }}
        >
          <MIProgressKpiCard
            title={title}
            icon={
              <Box
                sx={(theme) => ({
                  display: 'flex',
                  color: theme.colors.neutral.grey[300],
                  '& > svg': { width: 24, height: 24 },
                })}
              >
                {icon}
              </Box>
            }
            tooltipText={tooltip}
            denominator={denominator}
            bars={[{ numerator }]}
          />
        </Box>
      ))}
    </Box>
  );
};

export default PnCampaignStatistics;
