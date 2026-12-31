import { Box, Skeleton, Stack } from '@mui/material';
import { MIPaper } from '@pagopa/mui-italia';

const PnCampaignStatisticsLoading = () => (
  <Box
    data-testid="campaignStatisticsLoading"
    aria-hidden="true"
    sx={{
      mt: 2,
      display: 'flex',
      gap: 2,
      overflowX: 'auto',
      scrollSnapType: 'x mandatory',
    }}
  >
    {Array.from({ length: 3 }).map((_, index) => (
      <MIPaper
        key={index}
        padding={24}
        variant="outlined"
        borderRadius={16}
        sx={{
          flex: '1 0 240px',
          boxSizing: 'border-box',
          scrollSnapAlign: 'start',
        }}
      >
        <Stack spacing={1}>
          <Stack direction="row" spacing={1} alignItems="center">
            <Skeleton variant="circular" width={24} height={24} sx={{ bgcolor: 'grey.100' }} />
            <Skeleton
              variant="rounded"
              width={80}
              height={14}
              sx={{ borderRadius: '8px', bgcolor: 'grey.100' }}
            />
          </Stack>

          <Skeleton
            variant="rounded"
            width={60}
            height={32}
            sx={{ borderRadius: '8px', bgcolor: 'grey.100' }}
          />

          <Skeleton
            variant="rounded"
            width="100%"
            height={16}
            sx={{ borderRadius: '8px', bgcolor: 'grey.100' }}
          />

          <Skeleton
            variant="rounded"
            width={100}
            height={14}
            sx={{ borderRadius: '8px', bgcolor: 'grey.100' }}
          />
        </Stack>
      </MIPaper>
    ))}
  </Box>
);

export default PnCampaignStatisticsLoading;
