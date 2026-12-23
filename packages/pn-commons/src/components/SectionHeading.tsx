import React from 'react';

import Typography from '@mui/material/Typography';

type Props = {
  children?: React.ReactNode;
};

/**
 * Renders an h2 with the h6 typography variant
 */
const SectionHeading: React.FC<Props> = ({ children }) => (
  <Typography
    id="title-heading-section"
    component="h2"
    variant="h6"
    sx={{ fontSize: '1.5rem', fontWeight: 600, marginTop: 0 }}
  >
    {children}
  </Typography>
);

export default SectionHeading;
