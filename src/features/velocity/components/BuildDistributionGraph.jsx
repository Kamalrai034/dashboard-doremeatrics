// src/features/velocity/components/BuildDistributionGraph.jsx
import { Box, Grid, Typography, Paper } from '@mui/material';
// import ApplicationPie from './ApplicationPie';
import EnvironmentPie from './EnvironmentPie';
import BuildTrendChart from './BuildTrendChart';
import { mockBuildTrendsData, mockEnvData } from '../utils/dataTransformers';
import DrillDownPieChart from './DrillDownPieChart';

const BuildDistributionGraph = () => {
  return (
    <Paper sx={{ p: 0,  border: '1px solid #E8E8E8', overflow: 'hidden' }}>
      {/* Header Row */}
      <Box sx={{ bgcolor: '#ffffff', p: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
        <Typography variant="h6" sx={{ fontSize: '14px', fontWeight: 600 }}>
          Average Build Time (in mins) & Total Build
        </Typography>
      </Box>

      <Box sx={{ p: 3 }}>
        {/*  Top Row: Two Pie Charts */}
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            {/* <Box sx={{ mb: 2 }}>
                <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    Applications {'>'} <span style={{ color: '#1890FF', fontWeight: 'bold' }}>Bpm-all</span>
                </Typography>
            </Box> */}
            <DrillDownPieChart />
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Box sx={{ mb: 0 }}>
                <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    Environment {'>'} <span style={{ color: '#1890FF', fontWeight: 'bold' }}>Prod</span>
                </Typography>
            </Box>
            <EnvironmentPie data ={mockEnvData}/>
          </Grid>
        </Grid>

        {/*  Bottom Row: Trend Chart */}
        <Box sx={{ mt: 5 }}>
          <BuildTrendChart data={mockBuildTrendsData} />
        </Box>
      </Box>
    </Paper>
  );
};

export default BuildDistributionGraph;