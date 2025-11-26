import React, { useEffect, useState } from "react";
import { Button, Dialog, Divider, Paper, TextField, Typography } from "@mui/material";
import Box from "@mui/material/Box";
import LoginErrorBanner from "./components/LoginErrorString";
import ExternalLoginButtons from "./components/ExternalLoginButtons";


const LoginForm = ({ isDesktop }: {isDesktop: boolean}) => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        console.log("event started")
        console.log(username)
        console.log(password)

        if (!username || !password) {
            setError("Please enter both username and password");
            return;
        }

        const form = document.createElement("form");
        form.method = "POST";
        form.action = (window as any).__KEYCLOAK_LOGIN_ACTION__;
        console.log(form.action);

        const usernameInput = document.createElement("input");
        usernameInput.type = "hidden";
        usernameInput.name = "username";
        usernameInput.value = username;

        const passwordInput = document.createElement("input");
        passwordInput.type = "hidden";
        passwordInput.name = "password";
        passwordInput.value = password;

        const loginInput = document.createElement("input");
        loginInput.type = "hidden";
        loginInput.name = "login";
        loginInput.value = "Sign in";

        form.appendChild(usernameInput);
        form.appendChild(passwordInput);
        form.appendChild(loginInput);

        document.body.appendChild(form);
        form.submit();
    };

    return isDesktop ? (<div>
            <Box component="form"
                 id="login-form"
                 noValidate
                 autoComplete="off"
                 onSubmit={handleSubmit}
                 display="flex"
                 justifyContent="center"
                 textAlign="center"
                 sx={{
                     mt: { xs: 0, sm: 2 },
                     mb: { xs: 0, sm: 2 },
                     width: "100%",
                 }}>
                <Paper
                    elevation={3}
                    sx={{
                        p: { xs: 2, sm: 4 },
                        width: "100%",

                        mx: "auto",
                        borderRadius: 2,
                    }}
                >
                    <Typography
                        variant="h5"
                        sx={{ fontWeight: "bold", textAlign: "center", mb: 0.5 }}
                    >
                        Welcome to
                    </Typography>
                    <Typography
                        sx={{
                            fontWeight: "bold",
                            textAlign: "center",
                            color: "#005b96",
                            fontSize: 36,
                            mb: 1,
                        }}
                    >
                        MCC Dotnet Meetup!
                    </Typography>

                    <TextField variant="filled"
                               name="username"
                               label="Username"
                               margin="normal"
                               fullWidth
                               value={username}
                               onChange={(e) => setUsername(e.target.value)}
                    />

                    <TextField
                        variant="filled"
                        type="password"
                        fullWidth
                        name="password"
                        margin="normal"
                        label="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <br/>
                    <LoginErrorBanner errorMessage={error} isDesktop={isDesktop}/>
                    <Button
                        data-testid="login-button"
                        form="login-form"
                        variant="contained"
                        sx={{
                            backgroundColor: "#6fcf97",
                            color: "white",
                            fontWeight: "bold",
                            my: 2,
                            boxShadow:
                                "0px 6px 2px -4px rgba(0, 0, 0, 0.2), 0px 4px 4px 0px rgba(0, 0, 0, 0.14), 0px 2px 10px 0px rgba(0, 0, 0, 0.12)",
                            "&:hover": {
                                backgroundColor: "#5bbf83",
                            },
                        }}
                        type="submit"
                        fullWidth
                        size="large"
                    >
                        Sign In
                    </Button>

                    <ExternalLoginButtons isDesktop={isDesktop}/>

                </Paper>
            </Box>
        </div>
    ) : (
        <Box
            component="form"
            id="login-form-mobile"
            onSubmit={handleSubmit}
            noValidate
            autoComplete="off"
            sx={{
                width: "100%",
                bgcolor: "transparent",
                borderRadius: 2,
                boxShadow: "none",
                p: 3,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
            }}
        >
            <Typography
                variant="h5" fontWeight="bold" textAlign="center" mb={0.5}
            >
                Welcome to
            </Typography>
            <Typography
                sx={{
                    fontWeight: "bold",
                    textAlign: "center",
                    color: "#005b96",
                    fontSize: 32,
                    mb: 2,
                }}
            >
                MCC Dotnet Meetup!
            </Typography>

            <TextField variant="filled"
                       name="username"
                       label="Username"
                       margin="normal"
                       fullWidth
                       value={username}
                       onChange={(e) => setUsername(e.target.value)}
                       sx={{maxWidth: 350, mx: "auto", mb: 1, backgroundColor: "white"}}
            />

            <TextField
                variant="filled"
                type="password"
                fullWidth
                name="password"
                margin="normal"
                label="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                sx={{maxWidth: 350, mx: "auto", backgroundColor: "white"}}
            />
            
            <LoginErrorBanner errorMessage={error} isDesktop={isDesktop} />
            <Button
                data-testid="login-button"
                form="login-form-mobile"
                variant="contained"
                sx={{
                    maxWidth: 350,
                    mx: "auto",
                    backgroundColor: "#6fcf97",
                    color: "white",
                    fontWeight: "bold",
                    my: 1,
                    boxShadow:
                        "0px 6px 2px -4px rgba(0, 0, 0, 0.2), 0px 4px 4px 0px rgba(0, 0, 0, 0.14), 0px 2px 10px 0px rgba(0, 0, 0, 0.12)",
                    "&:hover": {
                        backgroundColor: "#5bbf83",
                    },
                }}
                type="submit"
                fullWidth
                size="large"
            >
                Sign In
            </Button>

            <ExternalLoginButtons isDesktop={isDesktop}/>
        </Box>
    );
};


export default LoginForm;
