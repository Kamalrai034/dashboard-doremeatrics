// src/features/velocity/components/BuildSummaryFilter.jsx
import { 
  Box, MenuItem, Select, Typography, Link, 
  FormControl, ToggleButton, ToggleButtonGroup 
} from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useVelocity } from '../context/VelocityContext';
import { useState } from 'react';

const BuildSummaryFilter = () => {
  const { selectedApp, selectedService, data, selectApp, selectService, resetToApps } = useVelocity();
  const [view, setView] = useState('dashboard');

  const handleViewChange = (event, nextView) => {
    if (nextView !== null) setView(nextView);
  };

  const availableServices = selectedApp && selectedApp !== 'All'
    ? data.find(app => app.appName === selectedApp)?.services || []
    : [];

  return (
    <Box sx={{ 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between', // Pushes toggle to the right
    //   mb: 3,
    boxSizing: 'border-box',
      width: '100%' ,
      px: "20px", 
      paddingBottom: "20px",
    }}>
      
      {/* Left Part: Filters */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2,  }}>
        
        {/* Application Select */}
        <FormControl size="small">
          <Select
            value={selectedApp || 'All'}
            onChange={(e) => selectApp(e.target.value)}
            IconComponent={KeyboardArrowDownIcon}
            sx={{
              minWidth: 160,
              bgcolor: '#ebf5ff', // Specific Figma light blue
              borderRadius: '6px',
              '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
              fontSize: '14px',
              color: '#333'
            }}
            // renderValue={(value) => (
            //   <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            //     <Typography sx={{ fontSize: '14px', color: '#666' }}>Application:</Typography>
            //     <Box sx={{ 
            //       bgcolor: '#007bff', color: '#fff', borderRadius: '50%', 
            //       width: 20, height: 20, fontSize: '11px', fontWeight: 700,
            //       display: 'flex', justifyContent: 'center', alignItems: 'center' 
            //     }}>
            //       {value === 'All' ? data.length : 1}
            //     </Box>
            //   </Box>
            // )}

            //instead of showing selection count, showing selected value

            renderValue={(selected) => (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography sx={{ fontSize: '14px', color: '#666' }}>Application:</Typography>
                <Box sx={{ 
                  bgcolor: '#007bff', color: '#fff', borderRadius: '4px', 
                  px: 1, py: 0.2, fontSize: '12px', fontWeight: 600,
                  display: 'flex', justifyContent: 'center', alignItems: 'center' 
                }}>
                  {selected}
                </Box>
              </Box>
            )}
          >
            <MenuItem value="All">All</MenuItem>
            {data.map(app => (
              <MenuItem key={app.appName} value={app.appName}>{app.appName}</MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* DYNAMIC: Service Select (Only visible if an app is selected) */}
        {selectedApp && selectedApp !== 'All' && (
          <FormControl size="small">
            <Select
              value={selectedService || 'All'}
              onChange={(e) => selectService(e.target.value)}
              IconComponent={KeyboardArrowDownIcon}
              sx={{
                minWidth: 180,
                bgcolor: '#ebf5ff', 
                borderRadius: '6px',
                '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                fontSize: '14px'
              }}
            //   renderValue={(value) => (
            //     <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            //       <Typography sx={{ fontSize: '14px', color: '#666' }}>Service:</Typography>
            //       <Box sx={{ 
            //         bgcolor: '#6c757d', color: '#fff', borderRadius: '50%', 
            //         width: 20, height: 20, fontSize: '11px', fontWeight: 700,
            //         display: 'flex', justifyContent: 'center', alignItems: 'center' 
            //       }}>
            //         {value === 'All Services' ? availableServices.length : 1}
            //       </Box>
            //     </Box>
            //   )}

            //instead of showing selection count, showing selected value
            renderValue={(selected) => (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography sx={{ fontSize: '14px', color: '#666' }}>Service:</Typography>
                  <Box sx={{ 
                    bgcolor: '#6c757d', color: '#fff', borderRadius: '4px', 
                    px: 1, py: 0.2, fontSize: '12px', fontWeight: 600,
                    display: 'flex', justifyContent: 'center', alignItems: 'center' 
                  }}>
                    {selected}
                  </Box>
                </Box>
              )}
            >
              <MenuItem value="All Services">All Services</MenuItem>
              {availableServices.map(service => (
                <MenuItem key={service.serviceName} value={service.serviceName}>
                  {service.serviceName}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}

        {/* Environment Select */}
        <FormControl size="small">
          <Select
            value="Prod"
            IconComponent={KeyboardArrowDownIcon}
            sx={{
              minWidth: 160,
              bgcolor: '#ebf5ff',
              borderRadius: '6px',
              '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
              fontSize: '14px'
            }}
            // renderValue={(value) => (
            //   <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            //     <Typography sx={{ fontSize: '14px', color: '#666' }}>Environment:</Typography>
            //     <Box sx={{ 
            //       bgcolor: '#007bff', color: '#fff', borderRadius: '50%', 
            //       width: 20, height: 20, fontSize: '11px', fontWeight: 700,
            //       display: 'flex', justifyContent: 'center', alignItems: 'center' 
            //     }}>5</Box>
            //   </Box>
            // )}
            //instead of showing selection count, showing selected value
            renderValue={(selected) => (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography sx={{ fontSize: '14px', color: '#666' }}>Environment:</Typography>
                <Box sx={{ 
                  bgcolor: '#007bff', color: '#fff', borderRadius: '4px', 
                  px: 1, py: 0.2, fontSize: '12px', fontWeight: 600,
                  display: 'flex', justifyContent: 'center', alignItems: 'center' 
                }}>
                  {selected}
                </Box>
              </Box>
            )}
          >
            <MenuItem value="Prod">Prod</MenuItem>
          </Select>
        </FormControl>

        <Box sx={{ borderLeft: '1px solid #ddd', height: '24px', mx: 1 }} />

        <Link 
          component="button" 
          onClick={resetToApps} 
          sx={{ 
            fontSize: '14px', 
            color: '#007bff', 
            textDecoration: 'none',
            fontWeight: 500 
          }}
        >
          Clear Filters
        </Link>
      </Box>

      {/* Right Part: View Switcher */}
      <Box sx={{ 
        border: '1px solid #ddd', 
        borderRadius: '8px', 
        p: '4px',
        bgcolor: '#fafafa' 
      }}>
        <ToggleButtonGroup
          value={view}
          exclusive
          onChange={handleViewChange}
          size="small"
          sx={{ '& .MuiToggleButton-root': { border: 'none', px: 2, py: 0.5, textTransform: 'none' } }}
        >
          <ToggleButton 
            value="dashboard" 
            sx={{ 
              borderRadius: '6px !important',
              '&.Mui-selected': { 
                bgcolor: '#fff', 
                // boxShadow: '0px 2px 4px rgba(0,0,0,0.1)', 
                border: '1px solid #ddd',
                color: '#333',
                fontWeight: 600
              } 
            }}
          >
            Dashboard
          </ToggleButton>
          <ToggleButton 
            value="list" 
            sx={{ 
              borderRadius: '6px !important',
              color: '#999',
              '&.Mui-selected': { 
                bgcolor: '#fff', 
                // boxShadow: '0px 2px 4px rgba(0,0,0,0.1)', 
                border: '1px solid #ddd',
                color: '#333',
                fontWeight: 600
            }
            }}
          >
            List Details
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>
    </Box>
  );
};

export default BuildSummaryFilter;