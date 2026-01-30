import { Box, Typography, IconButton, Breadcrumbs, Link } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import BarChartIcon from '../../../components/layout/icons/BarChartIcon';
import InfoIcon from '../../../components/layout/icons/InfoIcon';
import BarColorIcon from '../../../components/layout/icons/BarColorIcon';
import RightArrowIcon from '../../../components/layout/icons/RightArrowIcon';

const VelocitySubHeader = () => {
  return (
    <Box
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        bgcolor: '#FFFFFF',
        height: '48px',
        display: 'flex',
        alignItems: 'center',
        px: "20px",
        py: "21px",
        borderBottom: '1px solid #E8E8E8',
        boxShadow: '0px 2px 4px rgba(0,0,0,0.02)'
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center',  gap:"15px"}}>
        <BarColorIcon sx={{ width: 15, height: 16, }} />
        <RightArrowIcon sx={{ width: 6, height: 9, }}/>
        <Breadcrumbs 
          separator={<NavigateNextIcon sx={{ fontSize: 16, color: '#8C8C8C' }} />}
          sx={{ '& .MuiBreadcrumbs-li': { display: 'flex', alignItems: 'center' } }}
        >
          <Typography 
            sx={{ fontSize: '12px', color: '#505050', fontWeight: 600 }}
          >
            Feature Velocity
          </Typography>
        </Breadcrumbs>

        <IconButton size="small" sx={{ p: 0, color: '#BFBFBF' }}>
          <InfoIcon sx={{ fontSize: "17px" }} />
        </IconButton>
      </Box>
    </Box>
  );
};

export default VelocitySubHeader;