import React from "react";
import { Link } from "react-router-dom";
import {Box, Paper, TextField, Button, Typography} from '@mui/material';

const Register = props => {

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
                    Create Account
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
                    Join our beauty community
                </Typography>

                <form>
                    <TextField
                        fullWidth
                        label="Full Name"
                        type="text"
                        margin="normal"
                        required
                    />

                    <TextField
                        fullWidth
                        label="Email Address"
                        type="email"
                        margin="normal"
                        required
                    />

                    <TextField
                        fullWidth
                        label="Phone Number"
                        type="tel"
                        margin="normal"
                        required
                    />

                    <TextField
                        fullWidth
                        label="Password"
                        type="password"
                        margin="normal"
                        required
                    />

                    <TextField
                        fullWidth
                        label="Confirm Password"
                        type="password"
                        margin="normal"
                        required
                    />

                    <Button
                       fullWidth
                       variant="contained"
                       type="submit"
                       className="auth-button"
                    >
                        Create Account
                    </Button>
                </form>

                <Typography className="auth-footer">
                    Already have an account?{' '}
                    <Link  to="/login">
                      Login
                    </Link>

                </Typography>

            </Paper>

        </Box>
    );
};


export default Register;