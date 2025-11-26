import React from "react";
import LoginForm from "./LoginForm";
import Box from "@mui/material/Box";
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { useMediaQuery, useTheme } from "@mui/material";

const App: React.FC = () => {
    const theme = useTheme();
    const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
    
    return (
        <ThemeProvider theme={theme}>
        <Box
            className={isDesktop ? "App circles-background-portal": "App circles-background-dialog"}
            sx={{
                display: "flex",
                height: "100svh",
                width: "100%",
                justifyContent: "center", 
                alignItems: "center",
                px: 2,
            }}
        >
            <LoginForm isDesktop={isDesktop}/>
        </Box>
    </ThemeProvider>
    );
};


export default App;
