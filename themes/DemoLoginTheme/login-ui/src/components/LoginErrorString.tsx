import React, { useEffect } from "react";
import Alert from "@mui/material/Alert";
import { Box } from "@mui/material";

interface LoginErrorBannerProps {
    errorMessage?: string;
    isDesktop?: boolean;
}

const LoginErrorBanner: React.FC<LoginErrorBannerProps> = ({ errorMessage, isDesktop }) => {
    const kcError = (window as any).__KEYCLOAK_ERROR__;

    const messageToShow =
        (kcError?.type === "error" && kcError.summary?.trim()) ||
        errorMessage?.trim() ||
        null;
    

    if (!messageToShow) return null;
    

    return (
        <Box
            sx={{
                width: "100%",
                maxWidth: isDesktop ? 500 : 350,
                marginBottom: "1rem",
            }}
        >
            <Alert severity="error" sx={{ width: "100%" }}>
                {messageToShow}
            </Alert>
        </Box>
    );

};

export default LoginErrorBanner;