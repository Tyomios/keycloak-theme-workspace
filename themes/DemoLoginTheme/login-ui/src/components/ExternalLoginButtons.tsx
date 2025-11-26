import React from "react";
import Button from "@mui/material/Button";
import { Divider, Typography } from "@mui/material";
import Box from "@mui/material/Box";

interface ExternalLoginButtonsProps {
    isDesktop?: boolean;
}

const ExternalLoginButtons: React.FC<ExternalLoginButtonsProps> = ({isDesktop}) => {
    const providers = (window as any).__KEYCLOAK_IDENTITY_PROVIDERS__ || [];

    if (!providers.length) return null;

    return (
        <Box
            sx={{
                width: "100%",
                maxWidth: isDesktop ? 500 : 350,
                marginTop: isDesktop ? "20px" : "",
                mx: "auto"
            }}
        >
                <Divider textAlign="center" 
                         sx={{my: 2, fontSize: 16, fontVariant: "body2"}}>Or</Divider>
                {providers.map((idp: any) => (
                        <Button
                                key={idp.alias}
                                href={idp.loginUrl}
                                variant="outlined"
                                fullWidth
                                sx={{ mt: 1, maxWidth: isDesktop ? 500 : 350, }}
                        >
                            Sign in with {idp.displayName}
                        </Button>
                ))}
        </Box>
    );
};

export default ExternalLoginButtons;
