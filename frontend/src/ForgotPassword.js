import React from "react";
import { Link } from "react-router-dom";
import { Box, Paper, TextField, Button, Typography } from "@mui/material";

const ForgotPassword = () => {

    return (
        <Box 
           sx={{
            minHeight: '100vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor : 'rgba(240, 211, 211, 0.8)',
            padding: '25px',
           }}
        >

            <Paper  
              elevation={4}

              sx={{
                width: '100%',
                maxWidth: '450px',
                padding: '40px !important',
                borderRadius: '20px  !important',
                backgroundColor: '#ffffff !important',
                boxShadow: '0 8px 25px rgba(166, 77, 101, 0.15) !important',

              }}
            
            >

                <Typography 
                  variant="h4"

                  sx={{
                    textAlign:'center',
                    color: '#a64d65',
                    fontWeight: 'bold !important',
                    marginBottom: '12px !important',
                  }}

                >
                    Forgot Password?
                </Typography>

                <Typography 
                  sx={{
                    textAlign: 'center',
                    color: '#777',
                    fontSize: '15px !important',
                    lineHeight: '1.6 !important',
                    marginBottom: '25px !important',
                  }}
                >
                    Enter your registered email address.
                    We will send you a password reset link.
                </Typography>

                <form>
                    <TextField
                       fullWidth
                       label="Email Address"
                       type="email"
                       margin="normal"
                       required
                    />

                    <Button
                       fullWidth
                       variant="contained"
                       type="submit"
                       className="auth-button"
                    >
                        Send Reset Link
                    </Button>
                </form>

                <Typography className="auth-footer">
                    Remember your password?{' '}
                    <Link to="/login">
                      Back to Login
                    </Link>

                </Typography>

            </Paper>

        </Box>
    );
};


export default ForgotPassword;