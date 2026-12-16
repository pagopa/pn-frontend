import React, { useEffect, useRef } from 'react';

import { Box, Typography } from '@mui/material';
import { MIButton } from '@pagopa/mui-italia';

type Props = {
  icon?: React.ReactNode;
  title: string;
  subtitle?: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  onClickLabel?: string;
};

const CourtesyPage: React.FC<Props> = ({ icon, title, subtitle, onClick, onClickLabel }) => {
  const titleRef = useRef<HTMLHeadingElement>(null);

  // The courtesy page replaces the content of the page without a navigation (e.g. after a form is
  // sent) and the button that had the focus is removed: the focus moves to the title, so it is
  // announced by screen readers
  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  return (
    <Box
      data-testid="courtesy-page"
      sx={{
        maxWidth: '480px',
        minHeight: '400px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        mx: 'auto',
        my: 12,
      }}
    >
      <Box sx={{ svg: { height: '64px' } }}>{icon}</Box>
      <Typography
        ref={titleRef}
        tabIndex={-1}
        sx={{ outline: 0 }}
        component="h1"
        mt={4}
        mb={1}
        align="center"
        color="textPrimary"
        variant="h4"
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography align="center" color="textPrimary">
          {subtitle}
        </Typography>
      )}
      {onClick && (
        <MIButton
          id="courtesy-page-button"
          sx={{ marginTop: '24px' }}
          variant="contained"
          onClick={onClick}
        >
          {onClickLabel}
        </MIButton>
      )}
    </Box>
  );
};

export default CourtesyPage;
