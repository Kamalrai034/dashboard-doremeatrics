import { Box } from '@mui/material';
import MainSidebar from './Mainsidebar';

const AppLayout = ({ children }) => {
  return (
    /* This outer box fills the screen and handles the dark background for the "void" area */
    <Box sx={{ 
      width: '100vw', 
      height: '100vh', 
      bgcolor: '#000a12', // Darker shade for the area outside 1440px
      display: 'flex',
      justifyContent: 'center' // Centers the whole 1440px app
    }}>
      
      {/* This is your actual 1440px Application Shell */}
      <Box sx={{ 
        width: '100%',
        maxWidth: '1440px',
        height: '100%',
        display: 'flex',
        overflow: 'hidden',
        boxShadow: '0 0 50px rgba(0,0,0,0.3)' // Optional: adds depth on ultra-wide screens
      }}>
        
        {/* 1. Global Sidebar (Inside the 1440px) */}
        <MainSidebar />

        {/* 2. Main Content Area */}
        <Box 
          sx={{ 
            flexGrow: 1, 
            display: 'flex', 
            flexDirection: 'column', 
            overflow: 'hidden',
            bgcolor: '#F5F7FA' 
          }}
        >
          {/* Header would go here */}
          <Box sx={{ flexGrow: 1, overflow: 'hidden', display: 'flex' }}>
            {children}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default AppLayout;