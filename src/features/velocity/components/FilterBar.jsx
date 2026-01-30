// src/features/velocity/components/FilterBar.jsx
import { Box, MenuItem, Select, FormControl, InputLabel, Button } from '@mui/material';
import { useVelocity } from '../context/VelocityContext';

const FilterBar = () => {
  const { selectedApp, setSelectedApp, data } = useVelocity();

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 2 }}>
      <FormControl size="small" sx={{ minWidth: 200 }}>
        <InputLabel>Application</InputLabel>
        <Select
          value={selectedApp}
          label="Application"
          onChange={(e) => setSelectedApp(e.target.value)}
        >
          <MenuItem value="All">All Applications</MenuItem>
          {data.map(app => (
            <MenuItem key={app.appName} value={app.appName}>{app.appName}</MenuItem>
          ))}
        </Select>
      </FormControl>

      <Button variant="text" size="small" onClick={() => setSelectedApp('All')} sx={{ color: '#1890FF' }}>
        Clear Filters
      </Button>
    </Box>
  );
};

export default FilterBar;